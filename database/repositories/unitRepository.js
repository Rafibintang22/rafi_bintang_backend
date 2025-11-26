const { Unit } = require('../models');

class UnitRepository {
  async create(payload) {
    return Unit.create(payload);
  }

  async findAll(options = {}) {
    return Unit.findAll(options);
  }

  async findById(id, options = {}) {
    return Unit.findByPk(id, options);
  }

  async update(id, payload) {
    const unit = await Unit.findByPk(id);
    if (!unit) {
      return null;
    }
    return unit.update(payload);
  }

  async delete(id) {
    const unit = await Unit.findByPk(id);
    if (!unit) {
      return null;
    }
    await unit.destroy();
    return unit;
  }
}

module.exports = new UnitRepository();

