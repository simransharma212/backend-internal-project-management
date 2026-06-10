import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
dotenv.config();

import User from "../models/userModel.js";


const seedUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    await User.deleteMany({});

    const users = [
      {
        name: "Admin User",
        email: "admin@example.com",
        password: await bcrypt.hash("Admin@123", 10),
        role: "admin",
      },
      {
        name: "Project Manager",
        email: "manager@example.com",
        password: await bcrypt.hash("Manager@123", 10),
        role: "manager",
      },
      {
        name: "Team Member",
        email: "member@example.com",
        password: await bcrypt.hash("Member@123", 10),
        role: "member",
      },
    ];

    await User.insertMany(users);

    console.log("Users seeded successfully");

    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedUsers();