import expree from 'express';
import cors from "cors";
import dotenv from "dotenv";

import { connectDB } from "./config/dbconn.js";

dotenv.config();

const app = expree();
const PORT = process.env.PORT || 5001;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server started on PORT:", PORT);
  });
});  