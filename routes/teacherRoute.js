import express from "express";

import {getTeachers, createTeacher, updateTecher } from "../controllers/teacherController.js";

const router=express.Router()

router.get("/teacher", getTeachers)
router.post("/teacher", createTeacher)
router.put("/teacher/:id", updateTecher)

export default router