import { Router, Request, Response } from "express";
import { tasks, createTask } from "../data/tasks";
import { Task } from "../models/task";

// Create a router to handle all /tasks routes
const router = Router();

/*
  GET /tasks
  Returns the full list of tasks
*/
router.get("/", (req: Request, res: Response) => {
  res.json(tasks);
});

/*
  GET /tasks/:id
  Returns a single task by its id
*/
router.get("/:id", (req: Request, res: Response) => {
  // Convert id from URL (string) to number
  const id = Number(req.params.id);

  // Look for a task with the matching id
  const task = tasks.find(t => t.id === id);

  // If found, return it
  if (task) {
    res.json(task);
  } else {
    // Otherwise, return 404
    res.status(404).json({ message: "Task not found" });
  }
});

/*
  POST /tasks
  Creates a new task
*/
router.post("/", (req: Request, res: Response) => {
  // Read title from request body
  const { title } = req.body;

  // Validate input
  if (!title || typeof title !== "string") {
    res.status(400).json({ error: "Invalid task title" });
    return;
  }

  // Create and store the new task
  const newTask = createTask(title);

  // Return the created task
  res.status(201).json(newTask);
});

/*
  PUT /tasks/:id
  Updates an existing task
*/
router.put("/:id", (req: Request, res: Response) => {
  // Convert id from URL to number
  const id = Number(req.params.id);

  // Find the task
  const task = tasks.find(t => t.id === id);

  // If task does not exist, return 404
  if (!task) {
    res.status(404).json({ message: "Task not found" });
    return;
  }

  // Read fields from request body
  const { title, completed } = req.body;

  // Update title if provided
  if (typeof title === "string") {
    task.title = title;
  }

  // Update completed status if provided
  if (typeof completed === "boolean") {
    task.completed = completed;
  }

  // Return updated task
  res.json(task);
});

/*
  DELETE /tasks/:id
  Deletes a task by id
*/
router.delete("/:id", (req: Request, res: Response) => {
  // Convert id from URL to number
  const id = Number(req.params.id);

  // Find index of the task
  const index = tasks.findIndex(t => t.id === id);

  // If not found, return 404
  if (index === -1) {
    res.status(404).json({ message: "Task not found" });
    return;
  }

  // Remove task from array
  const deletedTask = tasks.splice(index, 1)[0];

  // Return confirmation
  res.json({ message: "Task deleted", task: deletedTask });
});

export default router;
