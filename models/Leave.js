const mongoose = require('mongoose')

const sch = mongoose.Schema({
    employeeName:String,
    startDate:Date,
    endDate:Date,
    reason:String,
    status:String
})

module.exports = mongoose.model('Leave',sch);