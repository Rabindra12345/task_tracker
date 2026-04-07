import { Component, Input, Output, EventEmitter } from '@angular/core';

import { TaskForm } from '../tasklist/TaskForm';

@Component({
  selector: 'app-taskitems',
  standalone: false,
  templateUrl: './taskitems.html',
  styleUrl: './taskitems.scss',
})
export class Taskitems {

  

  @Input() tasks: TaskForm[] = [];

  @Output() deleteTask = new EventEmitter<string>();

  @Output() editTask = new EventEmitter<TaskForm>();


  deleteItem(id: string) {
    const task = this.tasks.find(t=> t.id===id);
    if(task){
      this.deleteTask.emit(task.id);
    }
  }

  editItem(id: string) {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      this.editTask.emit(task);
    }
  }

  trackById(index: number, task: TaskForm): string {
    return task.id;
  }


}
