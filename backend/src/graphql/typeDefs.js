const { gql } = require("@apollo/server");

const { parse } = require("graphql");

const typeDefs = parse(`
  enum ReleaseStatus {
    planned
    ongoing
    done
  }

  type Release {
    id: ID!
    name: String!
    releaseDate: String!
    additionalInfo: String
    completedSteps: [Int!]!
    steps: [String!]!
    status: ReleaseStatus!
    createdAt: String!
    updatedAt: String!
  }

  type Query {
    releases: [Release!]!
    release(id: ID!): Release
  }

  type Mutation {
    createRelease(
      name: String!
      releaseDate: String!
      additionalInfo: String
    ): Release!

    updateReleaseInfo(
      id: ID!
      additionalInfo: String!
    ): Release!

    toggleReleaseStep(
      id: ID!
      stepIndex: Int!
    ): Release!

    deleteRelease(id: ID!): Boolean!
  }
`);

module.exports = typeDefs;
