
const { GraphQLError } = require("graphql");
const { pool } = require("../config/db");
const RELEASE_STEPS = require("../config/steps");
const { getReleaseStatus } = require("../utils/releaseUtils");

// Convert PostgreSQL row into GraphQL Release object
const formatRelease = (row) => {
  const completedSteps = row.completed_steps || [];

  return {
    id: String(row.id),
    name: row.name,
    releaseDate: new Date(row.release_date).toISOString(),
    additionalInfo: row.additional_info,
    completedSteps,
    steps: RELEASE_STEPS,
    status: getReleaseStatus(completedSteps),
    createdAt: new Date(row.created_at).toISOString(),
    updatedAt: new Date(row.updated_at).toISOString(),
  };
};

const getReleaseById = async (id) => {
  const result = await pool.query(
    "SELECT * FROM releases WHERE id = $1",
    [id]
  );

  return result.rows[0];
};

const resolvers = {
  Query: {
    // Get all releases
    releases: async () => {
      const result = await pool.query(
        "SELECT * FROM releases ORDER BY release_date ASC"
      );

      return result.rows.map(formatRelease);
    },

    // Get single release
    release: async (_, { id }) => {
      const row = await getReleaseById(id);

      return row ? formatRelease(row) : null;
    },
  },

  Mutation: {
    // Create a new release
    createRelease: async (_, { name, releaseDate, additionalInfo }) => {
      const cleanName = name.trim();
      const parsedDate = new Date(releaseDate);

      if (!cleanName) {
        throw new GraphQLError("Release name is required.");
      }

      if (Number.isNaN(parsedDate.getTime())) {
        throw new GraphQLError("Please provide a valid release date.");
      }

      const result = await pool.query(
        `INSERT INTO releases
          (name, release_date, additional_info)
         VALUES ($1, $2, $3)
         RETURNING *`,
        [cleanName, parsedDate.toISOString(), additionalInfo || ""]
      );

      return formatRelease(result.rows[0]);
    },

    // Update additional information
    updateReleaseInfo: async (_, { id, additionalInfo }) => {
      const result = await pool.query(
        `UPDATE releases
         SET additional_info = $1,
             updated_at = CURRENT_TIMESTAMP
         WHERE id = $2
         RETURNING *`,
        [additionalInfo, id]
      );

      if (result.rowCount === 0) {
        throw new GraphQLError("Release not found.");
      }

      return formatRelease(result.rows[0]);
    },

    // Check or uncheck a release step
    toggleReleaseStep: async (_, { id, stepIndex }) => {
      if (
        !Number.isInteger(stepIndex) ||
        stepIndex < 0 ||
        stepIndex >= RELEASE_STEPS.length
      ) {
        throw new GraphQLError("Invalid checklist step.");
      }

      const client = await pool.connect();

      try {
        await client.query("BEGIN");

        const result = await client.query(
          "SELECT * FROM releases WHERE id = $1 FOR UPDATE",
          [id]
        );

        if (result.rowCount === 0) {
          throw new GraphQLError("Release not found.");
        }

        const release = result.rows[0];
        const completedSteps = release.completed_steps || [];

        const updatedSteps = completedSteps.includes(stepIndex)
          ? completedSteps.filter((step) => step !== stepIndex)
          : [...completedSteps, stepIndex].sort((a, b) => a - b);

        const updated = await client.query(
          `UPDATE releases
           SET completed_steps = $1::jsonb,
               updated_at = CURRENT_TIMESTAMP
           WHERE id = $2
           RETURNING *`,
          [JSON.stringify(updatedSteps), id]
        );

        await client.query("COMMIT");

        return formatRelease(updated.rows[0]);
      } catch (error) {
        await client.query("ROLLBACK");
        throw error;
      } finally {
        client.release();
      }
    },

    // Delete a release
    deleteRelease: async (_, { id }) => {
      const result = await pool.query(
        "DELETE FROM releases WHERE id = $1",
        [id]
      );

      if (result.rowCount === 0) {
        throw new GraphQLError("Release not found.");
      }

      return true;
    },
  },
};
module.exports = resolvers;
