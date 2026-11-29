
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { ApolloServer } = require("@apollo/server");
const { expressMiddleware } = require("@as-integrations/express5");

const { connectDB, pool } = require("./config/db");
const typeDefs = require("./graphql/typeDefs");
const resolvers = require("./resolvers/resolvers");

const app = express();

const startServer = async () => {
  try {
    await connectDB();

const apolloServer = new ApolloServer({
  typeDefs,
  resolvers,
});

    await apolloServer.start();

    app.use(
      "/graphql",
      cors(),
      express.json(),
      expressMiddleware(apolloServer)
    );

    const PORT = process.env.PORT || 4000;

    const httpServer = app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}/graphql`);
    });

    const shutdown = async () => {
      console.log("Shutting down server...");

      httpServer.close(async () => {
        await apolloServer.stop();
        await pool.end();
        process.exit(0);
      });
    };

    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
