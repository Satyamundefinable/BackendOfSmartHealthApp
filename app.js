import express from "express";
import cors from "cors";
import user from "./Models/user.model.js";
import mongodbConnection from "./DataBaseConnection/Db.js";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";

const app = express();

dotenv.config();

const port = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "*",
    credentials: true,
  })
);

app.use(express.json());

app.use(express.urlencoded({ extended: true, limit: "16kb" }));

app.post("/signup", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const existingUser = await user.findOne({ email });

    if (existingUser) {
      return res
        .status(400)
        .send({ message: "User already exists with this email." });
    }

    const newUser = new user({
      username,
      email,
      password,
    });

    await newUser.save();

    res.status(201).json({ message: "User Registered Successfully" });
  } catch (error) {
    console.log("Error!!!!", error);
    res.status(500).send("Registration Failed");
  }
});


app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;


    const existingUser = await user.findOne({email});

        if (!existingUser || !(await bcrypt.compare(password, existingUser.password))) {
            return res.status(401).send("Invalid credentials");
        }
    res.status(200).send("Success");
    


    // const isPasswordCorrect = existingUser.password === password;

    // if (!isPasswordCorrect) {
    //   return res.status(400).send({ message: "Invalid Credentials" });
    // }



  } catch (error) {
    
     res.status(500).send("Server error");
  }


})


mongodbConnection()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server is Running on Port ${port}`);
    });
  })
  .catch((err) => {
    console.log("MongoDB Connection Failed", err);
  });
