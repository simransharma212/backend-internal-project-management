import {
  getAllTasks,
  getTaskById,
  updateTaskStatus,
  deleteTask,
  createTask,
  updateTask
} from "../services/task.service.js";
import Task from "../models/taskModel.js";
import { io } from "../server.js";

export const fetchTasks = async (req, res, next) => {
  try {
    const tasks =
      await getAllTasks();

    res.status(200).json({
      success: true,
      tasks,
    });
  } catch (err) {
    next(err);
  }
};

export const fetchTaskById = async (req, res, next) => {
  try {
    const task = await getTaskById(
      req.params.id
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
};

export const addTask = async (
  req,
  res,
  next
) => {
  try {
    const task = await createTask(
      req.body
    );
    io.emit("task-created", task);
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

export const changeTaskStatus = async (
  req,
  res,
  next
) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      {
        status: req.body.status,
      },
      {
        new: true,
      }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    io.emit("task-updated", task);

    res.status(200).json({
      success: true,
      message:
        "Task status updated successfully",
      task,
    });
  } catch (error) {
    next(error);
  }
};

export const removeTask = async ( req, res, next ) => {
    try {
       const taskId = req.params.id;

    await deleteTask(taskId);

    io.emit(
      "task-deleted",
      taskId
    );
      res.status(200).json({
        message:
          "Task deleted successfully",
      });
    } catch (error) {
      next(error);
    }
};

export const editTask = async (
  req,
  res,
  next
) => {
  try {
    const task = await updateTask(
      req.params.id,
      req.body
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }
      io.emit("task-updated", task);

    res.status(200).json({
      success: true,
      message:
        "Task updated successfully",
      task,
    });
  } catch (error) {
    next(error);
  }
};