const {
  Meeting,
  Unit,
  RuangMeeting,
  JenisKonsumsi,
} = require('../models');

class MeetingRepository {
  async create(payload) {
    return Meeting.create(payload);
  }

  async findAll() {
    return Meeting.findAll({
      include: [
        { model: Unit, as: 'unit' },
        { model: RuangMeeting, as: 'ruangMeeting' },
        {
          model: JenisKonsumsi,
          as: 'konsumsiList',
          through: { attributes: [] },
        },
      ],
    });
  }

  async findById(id) {
    return Meeting.findByPk(id, {
      include: [
        { model: Unit, as: 'unit' },
        { model: RuangMeeting, as: 'ruangMeeting' },
        {
          model: JenisKonsumsi,
          as: 'konsumsiList',
          through: { attributes: [] },
        },
      ],
    });
  }

  async update(id, payload) {
    const meeting = await Meeting.findByPk(id);
    if (!meeting) {
      return null;
    }
    return meeting.update(payload);
  }

  async delete(id) {
    const meeting = await Meeting.findByPk(id);
    if (!meeting) {
      return null;
    }
    await meeting.destroy();
    return meeting;
  }
}

module.exports = new MeetingRepository();

