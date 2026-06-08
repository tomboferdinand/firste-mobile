import app from "./app.js";
import { sequelize, createDatabaseIfNotExists } from "./config/database.js";

async function startServer() {

  try {

    await createDatabaseIfNotExists();

    await sequelize.sync();

    app.listen(5000, () => {
      console.log("Server started on port 5000");
    });

  } catch (error) {

    console.error("Database error:", error);

  }

}

startServer();