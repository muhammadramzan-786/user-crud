import express from "express";
import dotenv from "dotenv";
import userRoutes from "./routes/userRoute.js";
import subjectsRoutes from "./routes/subjectsRoutes.js";
import resultRoutes from "./routes/resultRoutes.js";
import teacherRoutes from "./routes/teacherRoute.js";
import connectDB from "./config/db.js";
import cors from 'cors';

const app = express();

const corsOptions = {
  origin: function (origin, callback) {
    // Allow: whitelisted domains + null origin (file://) + no origin (Postman etc)
    const whitelist = ['http://localhost:3000', 'http://localhost:5173', 'http://127.0.0.1:5500'];
    if (!origin || whitelist.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: 'GET,POST,PUT,DELETE',
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
};

app.use(cors(corsOptions));

dotenv.config()
connectDB()


// middleware
app.use(express.json());

// routes
app.use("/api", userRoutes);
app.use("/api", subjectsRoutes);
app.use("/api", resultRoutes);
app.use("/api", teacherRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
