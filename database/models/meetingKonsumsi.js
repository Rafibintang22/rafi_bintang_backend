module.exports = (sequelize, DataTypes) => {
  const MeetingKonsumsi = sequelize.define(
    'MeetingKonsumsi',
    {
      meetingId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        references: {
          model: 'meetings',
          key: 'id',
        },
        field: 'meeting_id',
      },
      konsumsiId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        references: {
          model: 'jenis_konsumsi',
          key: 'id',
        },
        field: 'konsumsi_id',
      },
    },
    {
      tableName: 'meeting_konsumsi',
      underscored: true,
      timestamps: false,
    }
  );

  return MeetingKonsumsi;
};

