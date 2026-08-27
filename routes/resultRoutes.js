import express from "express";
import { createResult, getResult } from "../controllers/resultController.js";

const router=express.Router()

router.get("/result", getResult)
router.post("/result", createResult)

export default router