import express from "express";

import {
  addTask,
  changeTaskStatus,
  editTask,
  fetchTaskById,
  fetchTasks,
  removeTask,
} from "../controllers/task.controller.js";

const router = express.Router();

router.get("/allTasks",fetchTasks
);

router.get("/:id", fetchTaskById);

router.post("/create", addTask);

router.put("/:id",editTask);

router.patch("/:id/status",changeTaskStatus);

router.delete( "/:id",removeTask);

export default router;