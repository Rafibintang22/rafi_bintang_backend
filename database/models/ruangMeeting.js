module.exports = (sequelize, DataTypes) => {
  const RuangMeeting = sequelize.define(
    'RuangMeeting',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      nama_ruangan: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      kapasitas: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      unitId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'units',
          key: 'id',
        },
        field: 'unit_id',
      },
    },
    {
      tableName: 'ruang_meeting',
      underscored: true,
    }
  );

  return RuangMeeting;
};

