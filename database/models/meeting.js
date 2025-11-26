module.exports = (sequelize, DataTypes) => {
  const Meeting = sequelize.define(
    'Meeting',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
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
      ruangMeetingId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'ruang_meeting',
          key: 'id',
        },
        field: 'ruang_meeting_id',
      },
      tanggalRapat: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        field: 'tanggal_rapat',
      },
      waktuMulai: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'waktu_mulai',
      },
      waktuSelesai: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'waktu_selesai',
      },
      jumlahPeserta: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'jumlah_peserta',
      },
      nominalKonsumsi: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'nominal_konsumsi',
      },
    },
    {
      tableName: 'meetings',
      underscored: true,
    }
  );

  return Meeting;
};

