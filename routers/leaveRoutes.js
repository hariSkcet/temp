const express = require('express')
const AddLeave = require('../controllers/leaveController.js')
const GetLeave = require('../controllers/leaveController.js')
const UpdateLeaves = require('../controllers/leaveController.js')
const deleteLeaves = require('../controllers/leaveController.js')
const Leave = require('../models/Leave.js')

const router = express.Router()

router.post('/leaves',AddLeave);
router.get('/leaves',GetLeave);
router.put('/leaves/:id',UpdateLeaves);
router.delete('/leaves/:id',deleteLeaves);

module.exports = router