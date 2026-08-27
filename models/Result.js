import mongoose from "mongoose";

const resultSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },

    subject: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subjects",
      required: true,
      index: true
    },

    marks: {
      type: Number,
      required: true
    },

    semester: {
      type: Number,
      required: true
    },

    grade: {
      type: String,
      enum: ["A", "B", "C", "D", "F"],
      default: "F"
    }
  },
  { timestamps: true }
);

const Result = mongoose.model("Result", resultSchema);
export default Result;
