import express from "express";
import { createSubjects, deleteSubject, findSubject, getSubjects, updateSubject } from "../controllers/subjectsController.js";

const router=express.Router()

router.get('/subjects',getSubjects)
router.post('/subjects',createSubjects)
router.put('/subjects/:id',updateSubject)
router.delete('/subjects/:id',deleteSubject)

router.get('/subjects/:id',findSubject)

export default router