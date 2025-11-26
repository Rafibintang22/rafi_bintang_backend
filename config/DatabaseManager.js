const { Sequelize } = require("sequelize");
const dbConfig = require("./database");
const seedMockData = require("./mockData");

class DatabaseManager {
    constructor() {
        this.sequelize = null;
    }

    initialize() {
        if (!this.sequelize) {
            this.sequelize = new Sequelize(
                dbConfig.database,
                dbConfig.username,
                dbConfig.password,
                {
                    host: dbConfig.host,
                    port: dbConfig.port,
                    dialect: dbConfig.dialect,
                    logging: dbConfig.logging,
                }
            );
        }
        return this.sequelize;
    }

    getInstance() {
        return this.initialize();
    }

    async authenticate() {
        const sequelize = this.getInstance();
        await sequelize.authenticate();
        return sequelize;
    }

    async sync(options = {}) {
        const sequelize = this.getInstance();
        await sequelize.sync(options);
        return sequelize;
    }

    /**
     * Synchronize models dengan yang ada pada database.
     * fungsinya untuk memastika tabel-tabel tetap ada dan sesuai dengan model yang ada.
     */
    async synchronize(models = [], options = {}) {
        const sequelize = this.getInstance();

        if (Array.isArray(models) && models.length) {
            await Promise.all(
                models.map((model) => {
                    if (model && typeof model.sync === "function") {
                        return model.sync(options);
                    }
                    return null;
                })
            );
            return sequelize;
        }

        await sequelize.sync(options);
        return sequelize;
    }

    async seed(models = {}) {
        await seedMockData(models);
    }

    async close() {
        if (this.sequelize) {
            await this.sequelize.close();
            this.sequelize = null;
        }
    }
}

module.exports = new DatabaseManager();
