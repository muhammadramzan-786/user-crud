import User from "../models/User.js";

export const getUsers = async (req, res) => {
  try {
    // const user =await User.find().limit(15).select("-password").populate("subject","title subcode -_id").lean();
    const user =await User.find().populate("subject","title subcode -_id");
    res.status(200).json({
      success: true,
      message: "Hello World!",
      data:user
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const createUser = async (req, res) => {
  try {
    const user =await User.create(req.body)
    console.log(req);
    
        if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(201).json({data:user,success: true,});
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user =await User.findByIdAndUpdate(id, req.body, {new:true})
    res.status(201).json({data:user,success: true,});
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const userName=await User.findById(id)
    const user =await User.findByIdAndDelete(id)
        if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(201).json({message:`${userName.name} user Deleted sucessfully `, success: true,});
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
