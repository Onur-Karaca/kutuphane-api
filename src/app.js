import express from "express";
import dotenv from "dotenv";
import bookRoutes from "../routes/bookRoutes.js";


dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;
app.use(express.json());

app.use("/api/books", bookRoutes);

app.listen(PORT,() => {
    console.log(`Sunucu baslatildi: ${PORT}`);
});