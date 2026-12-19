import { Component, signal } from '@angular/core';

interface Tasks {
  id: number;
  title: string;
  DueDate: Date;
}

@Component({
  selector: 'app-task',
  imports: [],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  tasks = signal<Tasks[]>([
    { id: 1, title: 'Task 1', DueDate: new Date('2023-03-13') },
    { id: 2, title: 'Task 2', DueDate: new Date('2023-03-14') },
    { id: 3, title: 'Task 3', DueDate: new Date('2023-03-15') },
  ]);

  newTaskTitle = signal('');

  private nextId = 4;

  setTasks(tasks: Tasks[]) {
    this.tasks.set(tasks);
  }

  clearTasks() {
    this.tasks.set([]);
  }

  addTask() {
    const title = this.newTaskTitle().trim();
    if (!title) {
      return;
    }

    this.tasks.update((tasks) => [
      ...tasks,
      { id: this.nextId++, title, DueDate: new Date() },
    ]);

    this.newTaskTitle.set('');
  }

  renameTask(id: number, title: string) {
    this.tasks.update((tasks) =>
      tasks.map((task) => (task.id === id ? { ...task, title } : task)),
    );
  }

  deleteTask(id: number) {
    this.tasks.update((tasks) => tasks.filter((task) => task.id !== id));
  }

  resetTasks() {
    this.tasks.set([
      { id: 1, title: 'Task 1', DueDate: new Date('2023-03-13') },
      { id: 2, title: 'Task 2', DueDate: new Date('2023-03-14') },
      { id: 3, title: 'Task 3', DueDate: new Date('2023-03-15') },
    ]);
    this.nextId = 4;
  }
}
