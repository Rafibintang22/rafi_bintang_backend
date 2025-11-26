const MeetingRepository = require('../database/repositories/meetingRepository');

const sendResponse = (res, status, success, message, data = null) =>
  res.status(status).json({ success, message, data });

const includeOptions = [
  { association: 'unit' },
  { association: 'ruangMeeting' },
  { association: 'konsumsiList' },
];

class MeetingController {
  async getAll(req, res) {
    try {
      const meetings = await MeetingRepository.findAll();
      return sendResponse(res, 200, true, 'Meetings retrieved successfully', meetings);
    } catch (error) {
      return sendResponse(res, 500, false, error.message);
    }
  }

  async getById(req, res) {
    try {
      const meeting = await MeetingRepository.findById(req.params.id);
      if (!meeting) {
        return sendResponse(res, 404, false, 'Meeting not found');
      }
      return sendResponse(res, 200, true, 'Meeting retrieved successfully', meeting);
    } catch (error) {
      return sendResponse(res, 500, false, error.message);
    }
  }

  async create(req, res) {
    try {
      const { konsumsiIds = [], ...payload } = req.body;
      const meeting = await MeetingRepository.create(payload);

      if (Array.isArray(konsumsiIds) && konsumsiIds.length) {
        await meeting.setKonsumsiList(konsumsiIds);
      }

      const freshMeeting = await MeetingRepository.findById(meeting.id);
      return sendResponse(res, 201, true, 'Meeting created successfully', freshMeeting);
    } catch (error) {
      return sendResponse(res, 500, false, error.message);
    }
  }

  async update(req, res) {
    try {
      const { konsumsiIds, ...payload } = req.body;
      const updatedMeeting = await MeetingRepository.update(req.params.id, payload);
      if (!updatedMeeting) {
        return sendResponse(res, 404, false, 'Meeting not found');
      }

      if (Array.isArray(konsumsiIds)) {
        await updatedMeeting.setKonsumsiList(konsumsiIds);
      }

      const freshMeeting = await MeetingRepository.findById(updatedMeeting.id);
      return sendResponse(res, 200, true, 'Meeting updated successfully', freshMeeting);
    } catch (error) {
      return sendResponse(res, 500, false, error.message);
    }
  }

  async remove(req, res) {
    try {
      const deletedMeeting = await MeetingRepository.delete(req.params.id);
      if (!deletedMeeting) {
        return sendResponse(res, 404, false, 'Meeting not found');
      }
      return sendResponse(res, 200, true, 'Meeting deleted successfully', deletedMeeting);
    } catch (error) {
      return sendResponse(res, 500, false, error.message);
    }
  }
}

module.exports = new MeetingController();

