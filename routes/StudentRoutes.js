const express = require("express")
const router = express.Router()
const student = require("../model/Students")


router.post("/create", async (req, res) => {
    try{
        const {name, course, age, enrolled} = req.body

        const newstudent = new student({
            name,
            age,
            course,
            enrolled
        })
       await newstudent.save()
       res.json(newstudent)

    } catch (err) {
       console.log(err)
       res.status(500).json({message:"error in creating students"})
    }
})
 
router.get("/", async (req,res) => {
    try{
       const Students = await student.find()
        res.json(Students)

    } catch(err){
        res.status(500).json({message: "Error fetching students"})
    }
})

module.exports = router


//rest api - reprentational state transfer
//crud operation - create, read, update, delete
//endpoint - api
//auth reg & login