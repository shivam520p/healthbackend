import express from "express";
import cors from 'cors';
import ConnectDB from "./database/ConnectDB.js";
import dotenv from 'dotenv';
import { authRoutes } from "./routes/auth.routes.js";
import { presRoutes } from "./routes/pre.routes.js";

const app = express();
dotenv.config();

const PORT = process.env.PORT || 5000;

app.use(cors({
    origin: 'http://localhost:8000',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));

app.get("/", (req, res) => {
    res.send("Hello World!!");
});

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/user', presRoutes);

ConnectDB()
    .then(() => {
        app.listen(PORT, () => console.log(`✅Server running on http://localhost:${PORT}`));
    })
    .catch((err) => {
        console.error('❌ DB connection failed:', err);
    });
