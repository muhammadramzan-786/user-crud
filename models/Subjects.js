import mongoose from "mongoose";

const subjectSchema= new mongoose.Schema(
    {
        title:{
            type:String,
            required: true,
        },
        subcode :{
            type:String,
            required: true,
        }
    }
)

const Subjects= mongoose.model("Subjects",subjectSchema)
export default Subjects