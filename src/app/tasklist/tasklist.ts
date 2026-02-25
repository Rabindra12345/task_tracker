import { Component, OnInit } from '@angular/core';
import { TaskForm } from './TaskForm';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';


@Component({
  selector: 'app-tasklist',
  standalone: false,
  templateUrl: './tasklist.html',
  styleUrl: './tasklist.scss',
})
export class Tasklist implements OnInit {

  taskForm: FormGroup;

  searchTerm: string = '';

  filteredTasks: TaskForm[] = [];

  showForm = false;

  submitted : boolean = false;

  toggleForm() {
    this.showForm = !this.showForm;
  }

  editingTaskId: string | null = null;

  timeOptions: string[] = [];

  tasks: TaskForm[] = [
  ];


  constructor(private fb: FormBuilder) {
    this.taskForm = this.fb.group({
      title: ['',Validators.required],
      description: ['',Validators.required],
      urgent: [false],
      selectedDate: [''], 
      selectedTime: [''] 
    });
  }


  ngOnInit() {
    if (typeof window !== 'undefined') {
      const savedTasks = localStorage.getItem('tasks');
      this.tasks = savedTasks ? JSON.parse(savedTasks) : [];
    }
    this.filteredTasks = this.tasks;
    // this.generateTimeOptions();
  }

  filterTasks(query: any) {
    const searchText = query as string;
    if (!searchText.trim()) {
      this.filteredTasks = this.tasks;
      return;
    }

    this.filteredTasks = this.tasks.filter(task =>
      task.title.toLowerCase().includes(searchText.toLowerCase()) ||
      task.description.toLowerCase().includes(searchText.toLowerCase())
    );
  }

  // filterTasks(query: string) {
  //   if (!query.trim()) {
  //     this.filteredTasks = this.tasks; // show all if search is empty
  //     return;
  //   }

  //   this.filteredTasks = this.tasks.filter(task =>
  //     task.title.toLowerCase().includes(query.toLowerCase()) ||
  //     task.description.toLowerCase().includes(query.toLowerCase())
  //   );
  // }


  addTasks() {
    this.submitted=true;
    if (this.taskForm.invalid) {
      console.log("Form is invalid");
      return;
    }
    const formValue = this.taskForm.value;
    const dateTime = `${formValue.selectedDate} ${formValue.selectedTime}`;
    if (this.editingTaskId) {
      console.log("INSIDE EDIT BLOCK");
      this.tasks = this.tasks.map(task =>
        task.id === this.editingTaskId
          ? { ...task, ...formValue, dateTime }
          : task
      );
      this.filteredTasks = this.tasks;
      this.editingTaskId = null;
      console.log("Iarray _:)"+this.filterTasks);
    } else {
      const newTask: TaskForm = {
        id: crypto.randomUUID(),
        dateTime: dateTime,  
        ...formValue
      };
      console.log('adding task:', newTask);
      this.tasks = [...this.tasks, newTask];
      this.filteredTasks = this.tasks; 
      console.log("Outside arr _:)",this.filteredTasks);
    }

    localStorage.setItem('tasks', JSON.stringify(this.tasks));
    this.taskForm.reset({ urgent: false });
    this.showForm = false;



    // const newTask: TaskForm = {
    //   dateTime: new Date().toISOString().split('T')[0],
    //   ...this.taskForm.value
    // };



    // this.tasks = [...this.tasks];
    // localStorage.setItem('tasks', JSON.stringify(this.tasks));

    // this.taskForm.reset({ urgent: false });
  }

  onDeleteTask(id: string) {
    console.log('deleting id:', id);
    console.log('tasks:', this.tasks);
    this.tasks = this.tasks.filter(task => task.id !== id);
    console.log('tasks after delete:', this.tasks);
    this.filteredTasks = this.tasks; 
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }

  // onDeleteTask(task: TaskForm){
  //   this.tasks= this.tasks.filter(task => task.id==task.id);
  //   localStorage.setItem('tasks', JSON.stringify(this.tasks));

  // }


  onEditTask(task: TaskForm) {
    this.editingTaskId = task.id;
    this.showForm = true; 
    this.taskForm.patchValue({
      title: task.title,
      description: task.description,
      urgent: task.urgent
    });
  }

  onSearchChanged(value: string) {
    this.searchTerm = value;
  }

  // get filteredTasks() {
  //   return this.tasks.filter(task =>
  //     task.title.toLowerCase().includes(this.searchTerm.toLowerCase())
  //   );
  // }

}
