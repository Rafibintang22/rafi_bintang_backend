const { DataTypes } = require('sequelize');
const DatabaseManager = require('../../config/DatabaseManager');

const sequelize = DatabaseManager.getInstance();

const Unit = require('./unit')(sequelize, DataTypes);
const RuangMeeting = require('./ruangMeeting')(sequelize, DataTypes);
const JenisKonsumsi = require('./jenisKonsumsi')(sequelize, DataTypes);
const Meeting = require('./meeting')(sequelize, DataTypes);
const MeetingKonsumsi = require('./meetingKonsumsi')(sequelize, DataTypes);

// Associations
Unit.hasMany(RuangMeeting, {
  foreignKey: 'unitId',
  as: 'ruangMeetings',
});
RuangMeeting.belongsTo(Unit, {
  foreignKey: 'unitId',
  as: 'unit',
});

Unit.hasMany(Meeting, {
  foreignKey: 'unitId',
  as: 'meetings',
});
Meeting.belongsTo(Unit, {
  foreignKey: 'unitId',
  as: 'unit',
});

RuangMeeting.hasMany(Meeting, {
  foreignKey: 'ruangMeetingId',
  as: 'meetings',
});
Meeting.belongsTo(RuangMeeting, {
  foreignKey: 'ruangMeetingId',
  as: 'ruangMeeting',
});

Meeting.belongsToMany(JenisKonsumsi, {
  through: MeetingKonsumsi,
  foreignKey: 'meetingId',
  otherKey: 'konsumsiId',
  as: 'konsumsiList',
});
JenisKonsumsi.belongsToMany(Meeting, {
  through: MeetingKonsumsi,
  foreignKey: 'konsumsiId',
  otherKey: 'meetingId',
  as: 'meetings',
});

module.exports = {
  sequelize,
  Unit,
  RuangMeeting,
  JenisKonsumsi,
  Meeting,
  MeetingKonsumsi,
};

