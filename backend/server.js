import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import { createPayment, verifyPayment } from "./paymentController.js";

dotenv.config();
const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true}));

//Route to create payment
app.post("/pay", createPayment);

//PayHere notify URL
app.post("/notify", verifyPayment);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});