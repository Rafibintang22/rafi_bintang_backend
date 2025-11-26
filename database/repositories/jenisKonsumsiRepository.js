const { JenisKonsumsi } = require('../models');

class JenisKonsumsiRepository {
  async create(payload) {
    return JenisKonsumsi.create(payload);
  }

  async findAll() {
    return JenisKonsumsi.findAll();
  }

  async findById(id) {
    return JenisKonsumsi.findByPk(id);
  }

  async update(id, payload) {
    const jenis = await JenisKonsumsi.findByPk(id);
    if (!jenis) {
      return null;
    }
    return jenis.update(payload);
  }

  async delete(id) {
    const jenis = await JenisKonsumsi.findByPk(id);
    if (!jenis) {
      return null;
    }
    await jenis.destroy();
    return jenis;
  }
}

module.exports = new JenisKonsumsiRepository();

