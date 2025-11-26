module.exports = (sequelize, DataTypes) => {
  const JenisKonsumsi = sequelize.define(
    'JenisKonsumsi',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      nama_konsumsi: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      tableName: 'jenis_konsumsi',
      underscored: true,
    }
  );

  return JenisKonsumsi;
};

