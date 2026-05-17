import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"
import bcrypt from "bcrypt"

dotenv.config({})
const app = express();

const connectDB = async () => {
    try {
        const db = mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected");
    }
    catch (error) {
        console.log("MongoDB connection failed");
        process.exit(1);
    }
}

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));



app.get("/", (req, res) => {
    res.json(
        {
            name: "Cloudy AI Service",
            Connection: "mongoose",
            DataBase: "MONGODB",
        }
    )
})
app.post("/register", (req, res) => {
    const { email, password} = req.body;
    console.log(email, password);
    res.status(201).json({message: "User registered"})
    console.log("User registered");
})

app.post("/login", (req, res) => {
    const { email, password} = req.body;
    console.log(email, password);
     res.status(201).json({message: "User registered"})
    console.log("User registered");
})





app.listen(process.env.PORT, () => {
    console.log(`Server started on port ${process.env.PORT}`);
})