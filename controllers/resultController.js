import Result from "../models/Result.js";

export const getResult=async(req,res)=>{
    try {
        // const results=await Result.find()
        const results=await Result.aggregate([
            {
                $match:{grade:"D"},
            },
            {
                $lookup:{
                    from:"users",
                    localField:"student",
                    foreignField:"_id",
                    as:"studentData"
                },
            },
            {
                $unwind:"$studentData"
            },
            {
                $lookup:{
                    from:"subjects",
                    localField:"subject",
                    foreignField:"_id",
                    as:"subjectData"
                }
            },
            {
                $unwind:"$subjectData"
            },
            {
                $project:{
                    "studentData.name":1,
                    "subjectData.title":1,
                    marks:1,
                    grade:1
                }
            }
        ])
        res.status(200).json({data:results})
    } catch (error) {
        res.status(400).json({message:error.message})
    }
}

export const createResult=async(req,res)=>{
    try {
        const results=await Result.create(req.body)
        res.status(200).json({data:results})
    } catch (error) {
        res.status(400).json({message:error.message})
    }
}