import Task from "../models/taskModel.js";

/**
 * @method [getAllTasks] use to fetch the list from Database
 */
export const getAllTasks = async () => {
    return await Task.find();
};

/**
 * @method [getTaskById] use to fetch the task from id 
 * @param {String} taskId 
 */
export const getTaskById = async (taskId) => {
    return await Task.findById(taskId);
};

export const createTask = async (
    taskData
) => {
    return await Task.create(taskData);
};

/**
 * @method [updateTaskStatus] use to update the  from the task id and needs to update the status part only 
 * @param {String} taskId 
 * @param {Boolean} status 
 */
export const updateTaskStatus = async (taskId, status) => {
    return await Task.findByIdAndUpdate(taskId, { status },
        { new: true }
    );
};

/**
 * @method [updateTask] use to update the task for the full Task
 * @param {String} taskId 
 * @param {Object} taskData 
 * @returns 
 */
export const updateTask = async (
    taskId,
    taskData
) => {
    return await Task.findByIdAndUpdate(
        taskId,
        taskData,
        {
            new: true,
            runValidators: true,
        }
    );
};

/**
 * @method [deleteTask] use to delete the task from the database 
 * @param {String} taskId 
 * @returns 
 */
export const deleteTask = async (taskId) => {
    return await Task.findByIdAndDelete(
      taskId
    );
  };