import express from "express";
import { createUser, deleteUser, getUsers, updateUser } from "../controllers/userController.js";

const router = express.Router();

// GET /api/user
router.get("/user", getUsers);
router.post("/user", createUser);
router.put("/user/:id", updateUser);
router.delete("/user/:id", deleteUser);

export default router;
