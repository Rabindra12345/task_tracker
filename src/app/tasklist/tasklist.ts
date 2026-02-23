import { Component, OnInit } from '@angular/core';
import { TaskForm } from './TaskForm';
import { FormBuilder, FormGroup } from '@angular/forms';


@Component({
  selector: 'app-tasklist',
  standalone: false,
  templateUrl: './tasklist.html',
  styleUrl: './tasklist.scss',
})
export class Tasklist implements OnInit{

  taskForm: FormGroup;

  searchTerm:string = '';

  filteredTasks: TaskForm[] = [];



  showForm = false;

toggleForm() {
  this.showForm = !this.showForm;
}

  editingTaskId: string | null = null;



  tasks: TaskForm[]=[
  ];


  constructor(private fb: FormBuilder) {
    this.taskForm = this.fb.group({
      title: [''],
      description: [''],
      urgent: [false]
    });
  
  }


  ngOnInit() {

    if (typeof window !== 'undefined') {
      const savedTasks = localStorage.getItem('tasks');
      this.tasks = savedTasks ? JSON.parse(savedTasks) : [];
    }

    this.filteredTasks = this.tasks; 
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
    const formValue = this.taskForm.value;

  if (this.editingTaskId) {
    this.tasks = this.tasks.map(task =>
      task.id === this.editingTaskId
        ? { ...task, ...formValue }
        : task
    );
    this.editingTaskId = null;
  } else {
    const newTask: TaskForm = {
      id: crypto.randomUUID(),
      dateTime: new Date().toISOString().split('T')[0],
      ...formValue
    };

    console.log('adding task:', newTask); 

    this.tasks = [...this.tasks, newTask];
  }

  localStorage.setItem('tasks', JSON.stringify(this.tasks));
  this.taskForm.reset({ urgent: false });


    // const newTask: TaskForm = {
    //   dateTime: new Date().toISOString().split('T')[0],
    //   ...this.taskForm.value
    // };



    // this.tasks = [...this.tasks];
    // localStorage.setItem('tasks', JSON.stringify(this.tasks));

    // this.taskForm.reset({ urgent: false });
  }

  onDeleteTask(id: string){
    console.log('deleting id:', id);
    console.log('tasks:', this.tasks);
    this.tasks = this.tasks.filter(task => task.id !== id);
    console.log('tasks after filter:', this.tasks);
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
}

  // onDeleteTask(task: TaskForm){
  //   this.tasks= this.tasks.filter(task => task.id==task.id);
  //   localStorage.setItem('tasks', JSON.stringify(this.tasks));

  // }


  onEditTask(task: TaskForm) {
  this.editingTaskId = task.id;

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
