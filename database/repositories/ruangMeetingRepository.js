const { RuangMeeting, Unit } = require('../models');

class RuangMeetingRepository {
  async create(payload) {
    return RuangMeeting.create(payload);
  }

  async findAll() {
    return RuangMeeting.findAll({ include: [{ model: Unit, as: 'unit' }] });
  }

  async findById(id) {
    return RuangMeeting.findByPk(id, { include: [{ model: Unit, as: 'unit' }] });
  }

  async update(id, payload) {
    const ruangMeeting = await RuangMeeting.findByPk(id);
    if (!ruangMeeting) {
      return null;
    }
    return ruangMeeting.update(payload);
  }

  async delete(id) {
    const ruangMeeting = await RuangMeeting.findByPk(id);
    if (!ruangMeeting) {
      return null;
    }
    await ruangMeeting.destroy();
    return ruangMeeting;
  }
}

module.exports = new RuangMeetingRepository();

