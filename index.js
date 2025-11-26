const express = require("express");
const cors = require("cors");
const routes = require("./routes");
const DatabaseManager = require("./config/DatabaseManager");
const models = require("./database/models");
const { sequelize, ...entityModels } = models;

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
    cors({
        origin: "http://localhost:3000",
        methods: "GET,POST,PUT,DELETE",
        allowedHeaders: "Content-Type,Authorization",
    })
);

app.use(express.json());
app.use("/", routes);

app.get("/health", (req, res) => res.json({ success: true, message: "Server is healthy" }));

const startServer = async () => {
    try {
        await DatabaseManager.authenticate();
        await DatabaseManager.synchronize(Object.values(entityModels));
        await DatabaseManager.seed(entityModels);
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Unable to start the server:", error);
        process.exit(1);
    }
};

startServer();
