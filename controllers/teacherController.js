import Teacher from "../models/Teacher.js";

export const getTeachers = async (req, res) => {
  try {
    const teacher =await Teacher.find();
    res.status(200).json({
      success: true,
      message: "Hello World!",
      data:teacher
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

export const createTeacher = async (req , res) => {
  try {
    const teacher = await Teacher.create(req.body)
    if(!teacher){
      return res.status(404).json({message: "User not found"})
    }
    res.status(201).json({success: true, message: "Teacher Created Successfully."})
  } catch (error) {
    res.status(400).json({message:error.message})
  }
}

export const updateTecher = async (req, res) => {
  try {
    const {id} = req.params
  const teacher = await Teacher.findByIdAndUpdate(id, req.body, { new: true })
  if(!teacher){
    res.status(404).json({
        success: false,
        message: "Teacher not found",
      });
  }
  res.status(200).json({
      success: true,
      data: teacher
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

