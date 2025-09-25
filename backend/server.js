import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/dbConfig.js";
import multer from "multer";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(express.json());
// Static Uploads
app.use("/uploads", express.static("uploads"));


connectDB();

let uploader = multer({
  storage: multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "./uploads/");
    },
    filename: function (req, file, cb) {
      cb(null, file.originalname);
    },
  }),
});




app.get("/", (req, res) => {
  res.json({ message: "API is live" });
});


app.post("/api/uploadData", uploader.single("avatar"), (req, res) => {
  res.json({ message: "API is live" });
});


app.listen(PORT, () => {
  console.log('Server running ...')
});
