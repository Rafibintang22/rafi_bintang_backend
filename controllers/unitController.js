const UnitRepository = require('../database/repositories/unitRepository');

const sendResponse = (res, status, success, message, data = null) =>
  res.status(status).json({ success, message, data });

class UnitController {
  async getAll(req, res) {
    try {
      const units = await UnitRepository.findAll();
      return sendResponse(res, 200, true, 'Units retrieved successfully', units);
    } catch (error) {
      return sendResponse(res, 500, false, error.message);
    }
  }

  async getById(req, res) {
    try {
      const unit = await UnitRepository.findById(req.params.id);
      if (!unit) {
        return sendResponse(res, 404, false, 'Unit not found');
      }
      return sendResponse(res, 200, true, 'Unit retrieved successfully', unit);
    } catch (error) {
      return sendResponse(res, 500, false, error.message);
    }
  }

  async create(req, res) {
    try {
      const unit = await UnitRepository.create(req.body);
      return sendResponse(res, 201, true, 'Unit created successfully', unit);
    } catch (error) {
      return sendResponse(res, 500, false, error.message);
    }
  }

  async update(req, res) {
    try {
      const updatedUnit = await UnitRepository.update(req.params.id, req.body);
      if (!updatedUnit) {
        return sendResponse(res, 404, false, 'Unit not found');
      }
      return sendResponse(res, 200, true, 'Unit updated successfully', updatedUnit);
    } catch (error) {
      return sendResponse(res, 500, false, error.message);
    }
  }

  async remove(req, res) {
    try {
      const deletedUnit = await UnitRepository.delete(req.params.id);
      if (!deletedUnit) {
        return sendResponse(res, 404, false, 'Unit not found');
      }
      return sendResponse(res, 200, true, 'Unit deleted successfully', deletedUnit);
    } catch (error) {
      return sendResponse(res, 500, false, error.message);
    }
  }
}

module.exports = new UnitController();

