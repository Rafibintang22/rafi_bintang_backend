const RuangMeetingRepository = require('../database/repositories/ruangMeetingRepository');

const sendResponse = (res, status, success, message, data = null) =>
  res.status(status).json({ success, message, data });

class RuangMeetingController {
  async getAll(req, res) {
    try {
      const rooms = await RuangMeetingRepository.findAll();
      return sendResponse(res, 200, true, 'Meeting rooms retrieved successfully', rooms);
    } catch (error) {
      return sendResponse(res, 500, false, error.message);
    }
  }

  async getById(req, res) {
    try {
      const room = await RuangMeetingRepository.findById(req.params.id);
      if (!room) {
        return sendResponse(res, 404, false, 'Meeting room not found');
      }
      return sendResponse(res, 200, true, 'Meeting room retrieved successfully', room);
    } catch (error) {
      return sendResponse(res, 500, false, error.message);
    }
  }

  async create(req, res) {
    try {
      const room = await RuangMeetingRepository.create(req.body);
      return sendResponse(res, 201, true, 'Meeting room created successfully', room);
    } catch (error) {
      return sendResponse(res, 500, false, error.message);
    }
  }

  async update(req, res) {
    try {
      const updatedRoom = await RuangMeetingRepository.update(req.params.id, req.body);
      if (!updatedRoom) {
        return sendResponse(res, 404, false, 'Meeting room not found');
      }
      return sendResponse(res, 200, true, 'Meeting room updated successfully', updatedRoom);
    } catch (error) {
      return sendResponse(res, 500, false, error.message);
    }
  }

  async remove(req, res) {
    try {
      const deletedRoom = await RuangMeetingRepository.delete(req.params.id);
      if (!deletedRoom) {
        return sendResponse(res, 404, false, 'Meeting room not found');
      }
      return sendResponse(res, 200, true, 'Meeting room deleted successfully', deletedRoom);
    } catch (error) {
      return sendResponse(res, 500, false, error.message);
    }
  }
}

module.exports = new RuangMeetingController();

