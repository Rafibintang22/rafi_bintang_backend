const express = require('express');
const UnitController = require('./controllers/unitController');
const RuangMeetingController = require('./controllers/ruangMeetingController');
const JenisKonsumsiController = require('./controllers/jenisKonsumsiController');
const MeetingController = require('./controllers/meetingController');

const router = express.Router();

// Unit routes
router.get('/units', (req, res) => UnitController.getAll(req, res));
router.get('/units/:id', (req, res) => UnitController.getById(req, res));
router.post('/units', (req, res) => UnitController.create(req, res));
router.put('/units/:id', (req, res) => UnitController.update(req, res));
router.delete('/units/:id', (req, res) => UnitController.remove(req, res));

// Ruang Meeting routes
router.get('/ruang-meeting', (req, res) => RuangMeetingController.getAll(req, res));
router.get('/ruang-meeting/:id', (req, res) => RuangMeetingController.getById(req, res));
router.post('/ruang-meeting', (req, res) => RuangMeetingController.create(req, res));
router.put('/ruang-meeting/:id', (req, res) => RuangMeetingController.update(req, res));
router.delete('/ruang-meeting/:id', (req, res) => RuangMeetingController.remove(req, res));

// Jenis Konsumsi routes
router.get('/jenis-konsumsi', (req, res) => JenisKonsumsiController.getAll(req, res));
router.get('/jenis-konsumsi/:id', (req, res) => JenisKonsumsiController.getById(req, res));
router.post('/jenis-konsumsi', (req, res) => JenisKonsumsiController.create(req, res));
router.put('/jenis-konsumsi/:id', (req, res) => JenisKonsumsiController.update(req, res));
router.delete('/jenis-konsumsi/:id', (req, res) => JenisKonsumsiController.remove(req, res));

// Meeting routes
router.get('/meeting', (req, res) => MeetingController.getAll(req, res));
router.get('/meeting/:id', (req, res) => MeetingController.getById(req, res));
router.post('/meeting', (req, res) => MeetingController.create(req, res));
router.put('/meeting/:id', (req, res) => MeetingController.update(req, res));
router.delete('/meeting/:id', (req, res) => MeetingController.remove(req, res));

module.exports = router;

