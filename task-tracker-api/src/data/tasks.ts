import { Task } from "../models/task";
//we import our task object from our models folder.
//this will allow us to create an in-memory array of tasks to store our data.
// in-memory means that the data will be lost when the server restarts.
//we create an in-memory array to store our tasks.
export const tasks: Task[] = [];
let nextId = 1;
//we also create a variable to keep track of the next id to assign to a new task.


export function createTask(title: string): Task{
    const newTask: Task = {
        id: nextId,
        title:title,
        completed: false
    };
    tasks.push(newTask)
    nextId++

    return newTask;
}