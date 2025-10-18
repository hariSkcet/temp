const Leave = require('../models/Leave.js')

const deleteLeaves = async(req,res) => {
    try{

    }
    catch(e){
        return res.status(400).json(e)
    }
}
const AddLeave = async(req,res) => {
    try{
        const leave = req.body;
        await Leave.insertOne(leave)
        Leave.save()
    }
    catch(e){
        return res.status(400).json(e)
    }
}
const GetLeave = async(req,res) => {
    try{
        const leave = await Leave.find({})
        console.log("jj")
        return res.status(200).json(leave);
    }
    catch(e){
        return res.status(400).json(e)
    }
   
}
const UpdateLeaves = (req,res) => {
    try{

    }
    catch(e){
        return res.status(400).json(e)
    }
}

module.exports = [
    UpdateLeaves,
    AddLeave,
    deleteLeaves,
    GetLeave
]