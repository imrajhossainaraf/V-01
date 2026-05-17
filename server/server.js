import express from "express"
import { rateLimit } from "express-rate-limit";
import dotenv from "dotenv"
import mongoose from "mongoose"
import bcrypt from "bcrypt"
import cors from "cors"
import session from "express-session";

dotenv.config({})
const app = express();

const connectDB = async () => {
    try {
        const db = await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected");
    }
    catch (error) {
        console.log("MongoDB connection failed");
        process.exit(1);
    }
}

connectDB();



const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
}, {timestamps: true})


const User = mongoose.model("User", userSchema);
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 5, // 5 failed attempts allowed
  standardHeaders: "draft-8",
  legacyHeaders: false,
  skipSuccessfulRequests: true, // IMPORTANT for production!
  message: {
    message:
      "Too many login attempts from this IP, please try again after 15 minutes",
  },
});

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,

    cookie: {
      maxAge: 1000 * 60 * 60 * 24, // 1 day
      httpOnly: true,
    },
  }),
);



app.get("/", (req, res) => {
    res.json({
      confirmation: "success",
      message: "The server is running efficiently",
    });
})




app.post("/register", authLimiter, async(req, res) => {
    const { email, password} = req.body;
    const userExists = await User.findOne({email});
    if (userExists) {
        return res.status(400).json({
            message: "User already exists"
        });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({email, password: hashedPassword});
    await user.save();

    const findID = await User.findOne({email});

    req.session.user = {
       id: findID._id,
       email: findID.email,
     };

    res.status(201).json({
        confirmation: true,
        user: {
            id: findID._id,
            email: findID.email,
        }
    })
})

app.post("/login", authLimiter, async (req, res) => {
    const { email, password} = req.body;

    const user = await User.findOne({email});
    if (!user) {
        return res.status(401).json({message: "Invalid credentials"});
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.status(401).json({message: "Invalid credentials"});
    }

    req.session.user = {
        id: user._id,
        email: user.email,
    };
    
    console.log(req.session);
    res.status(201).json({
        confirmation: true,
        user: {
            id: user._id,
            email: user.email,
        }
    });
})





app.get("/auth-check", (req, res) => {
    if (req.session && req.session.user) {
        return res.status(200).json({
            authenticated: true,
            user: req.session.user
        });
    } else {
        return res.status(401).json({
            authenticated: false,
            message: "Not authenticated"
        });
    }
});

app.listen(process.env.PORT, () => {
    console.log(`Server started on port ${process.env.PORT}`);
})