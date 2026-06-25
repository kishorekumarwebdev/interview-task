const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config();

const app = express();

app.use(express.json());

app.use(express.static(path.join(__dirname)));

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const studentSchema = new mongoose.Schema({
  name:String,
  email:String,
  age:Number,
  college:String
});

const Student = mongoose.model("Student", studentSchema);

app.post("/addStudent", async (req,res) => {

  try{

    const student = await Student.create(req.body);

    console.log("📝 New Student Saved:");
    console.log("   Name:", student.name);
    console.log("   Email:", student.email);
    console.log("   Age:", student.age);
    console.log("   College:", student.college);
    console.log("   ID:", student._id);

    res.json(student);

  }catch(err){

    res.status(500).json({
      message:"Server Error"
    });

  }

});

app.listen(5000, () => {
  console.log("Server Running On http://localhost:5000");
});