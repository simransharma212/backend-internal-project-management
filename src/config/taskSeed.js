import mongoose from "mongoose";
import dotenv from "dotenv";
import Task from "../models/taskModel.js";

dotenv.config();

const tasks = [
  {
    title: "Fix Login Validation",
    description: "Validate email and password",
    status: "todo",
    priority: "high",
    assignee: "Rahul",
  },
  {
    title: "Implement JWT Auth",
    description: "Generate and verify JWT",
    status: "in-progress",
    priority: "medium",
    assignee: "John",
  },
  {
    title: "Create Project API",
    description: "CRUD operations",
    status: "done",
    priority: "low",
    assignee: "Alex",
  },
];

const seedTasks = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Task.deleteMany();

    await Task.insertMany(tasks);

    console.log("Tasks Seeded");

    process.exit();
  } catch (err) {
    console.error(err);

    process.exit(1);
  }
};

seedTasks();