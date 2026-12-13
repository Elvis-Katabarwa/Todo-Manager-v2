import prisma from "../../prisma/prismaClient.js";

export const getAllTasks = async (req, res) => {
  const { id } = req.user;

  try {
    const tasks = await prisma.task.findMany({
      where: {
        creator: +id,
      },
    });

    res.status(200).json({
      success: true,
      message: "Tasks were successfully retrieved.",
      data: tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error. Please try again later",
    });
  }
};
export const getSingleTask = async (req, res) => {
  const { id } = req.user;
  const { id: task_id } = req.params;

  try {
    const task = await prisma.task.findFirstOrThrow({
      where: {
        AND: {
          id: +task_id,
          creator: +id,
        },
      },
    });

    res.status(200).json({
      success: true,
      message: "Task was successfully retrieved.",
      data: task,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: "Task was not found.",
    });
  }
};
export const createTasks = async (req, res) => {
  const body = req.body;
  const { id } = req.user;

  try {
    const task = await prisma.task.create({
      data: {
        title: body.title,
        description: body.description,
        is_Completed: body.is_Completed,
        status: body.status,
        creator: +id,
      },
    });

    res.status(201).json({
      success: true,
      message: "Task was successfully created.",
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error. Please try again later",
    });
  }
};

export const updateTasks = async (req, res) => {
  const { id } = req.user;
  const { id: task_id } = req.params;
  const body = req.body;

  const task = await prisma.task.findFirstOrThrow({
    where: {
      AND: {
        id: +task_id,
        creator: +id,
      },
    },
  });

  if (!task) {
    res.status(404).json({ message: "Task was not found." });
  }

  try {
    const task = await prisma.task.update({
      where: {
        id: +task_id,
      },
      data: body,
    });

    res.status(200).json({
      success: true,
      message: "Task was successfully updated.",
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error. Please try again later",
    });
  }
};

export const deleteTasks = async (req, res) => {
  const { id } = req.user;
  const { id: task_id } = req.params;

  const task = await prisma.task.findFirstOrThrow({
    where: {
      AND: {
        id: +task_id,
        creator: +id,
      },
    },
  });

  if (!task) {
    res.status(404).json({ message: "Task was not found." });
  }

  try {
    await prisma.task.delete({
      where: {
        id: +task_id,
      },
    });

    res.status(200).json({
      success: true,
      message: "Task was successfully deleted.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error. Please try again later",
    });
  }
};
