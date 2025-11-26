const JenisKonsumsiRepository = require('../database/repositories/jenisKonsumsiRepository');

const sendResponse = (res, status, success, message, data = null) =>
  res.status(status).json({ success, message, data });

class JenisKonsumsiController {
  async getAll(req, res) {
    try {
      const konsumsi = await JenisKonsumsiRepository.findAll();
      return sendResponse(res, 200, true, 'Jenis konsumsi retrieved successfully', konsumsi);
    } catch (error) {
      return sendResponse(res, 500, false, error.message);
    }
  }

  async getById(req, res) {
    try {
      const jenis = await JenisKonsumsiRepository.findById(req.params.id);
      if (!jenis) {
        return sendResponse(res, 404, false, 'Jenis konsumsi not found');
      }
      return sendResponse(res, 200, true, 'Jenis konsumsi retrieved successfully', jenis);
    } catch (error) {
      return sendResponse(res, 500, false, error.message);
    }
  }

  async create(req, res) {
    try {
      const jenis = await JenisKonsumsiRepository.create(req.body);
      return sendResponse(res, 201, true, 'Jenis konsumsi created successfully', jenis);
    } catch (error) {
      return sendResponse(res, 500, false, error.message);
    }
  }

  async update(req, res) {
    try {
      const jenis = await JenisKonsumsiRepository.update(req.params.id, req.body);
      if (!jenis) {
        return sendResponse(res, 404, false, 'Jenis konsumsi not found');
      }
      return sendResponse(res, 200, true, 'Jenis konsumsi updated successfully', jenis);
    } catch (error) {
      return sendResponse(res, 500, false, error.message);
    }
  }

  async remove(req, res) {
    try {
      const jenis = await JenisKonsumsiRepository.delete(req.params.id);
      if (!jenis) {
        return sendResponse(res, 404, false, 'Jenis konsumsi not found');
      }
      return sendResponse(res, 200, true, 'Jenis konsumsi deleted successfully', jenis);
    } catch (error) {
      return sendResponse(res, 500, false, error.message);
    }
  }
}

module.exports = new JenisKonsumsiController();

