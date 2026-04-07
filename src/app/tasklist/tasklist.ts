import { Component, OnDestroy, OnInit } from '@angular/core';
import { TaskForm } from './TaskForm';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';

import { debounceTime } from 'rxjs/operators';
import { interval } from 'rxjs';


import { ChangeDetectorRef } from '@angular/core';
import { DialogConfig } from './DailogConfig';

import { NgZone } from '@angular/core';


@Component({
  selector: 'app-tasklist',
  standalone: false,
  templateUrl: './tasklist.html',
  styleUrl: './tasklist.scss',
})
export class Tasklist implements OnInit, OnDestroy {

  taskForm: FormGroup;

  searchTerm: string = '';

  showReminderDialog = false;
  reminderTask: TaskForm | null = null;

  inactivitySub!: Subscription;

  private intervalSub!: Subscription;

  dialogConfig!: DialogConfig;


  filteredTasks: TaskForm[] = [];

  showForm = false;

  initialTime: Date = new Date();

  submitted: boolean = false;

  notified: boolean = false;


  toggleForm() {
    console.log("ADD FORM ICON CLICKED !!");
    this.showForm = !this.showForm;
  }

  editingTaskId: string | null = null;

  timeOptions: string[] = [];

  tasks: TaskForm[] = [
  ];

  showBanner = true;

closeBanner() {
  this.showBanner = false;
}


  constructor(private fb: FormBuilder, private cdr: ChangeDetectorRef, private ngZone: NgZone) {
    this.taskForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      urgent: [false],
      selectedDate: [''],
      selectedTime: ['']
    });
  }


  ngOnInit() {
    console.log("INITIALIZED TASKLIST COMPONENT !!__________________________");
    if (typeof window !== 'undefined') {
      const savedTasks = localStorage.getItem('tasks');
      this.tasks = savedTasks ? JSON.parse(savedTasks) : [];
    }
    this.filteredTasks = this.tasks;
    this.inactivitySub = this.taskForm.valueChanges
      .pipe(debounceTime(5000))
      .subscribe(() => {
        if (!this.taskForm.touched && this.showForm) {
          this.showForm = false;
        }
      });

    this.intervalSub = interval(5000).subscribe(() => {
      this.ngZone.run(()=>{
        this.checkTaskDues();
      });
    });

    console.log(this.showForm);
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
    console.log("ADD TASK CLICKED __________________________");
    this.submitted = true;
    if (this.taskForm.invalid) {
      console.log("Form is invalid");
      return;
    }
    let dateTime: string | null = null;
    const formValue = this.taskForm.value;
    if (formValue.selectedDate && formValue.selectedTime) {
      dateTime = `${formValue.selectedDate} ${formValue.selectedTime}`;
    }
    if (this.editingTaskId) {
      console.log("INSIDE EDIT BLOCK");
      this.tasks = this.tasks.map(task =>
        task.id === this.editingTaskId
          ? { ...task, ...formValue, ...(dateTime ? { dateTime } : {}) }
          : task
      );
      this.filteredTasks = this.tasks;
      this.editingTaskId = null;
      console.log("Iarray _:)" + this.filterTasks);
    } else {
      const newTask: TaskForm = {
        id: crypto.randomUUID(),
        dateTime: dateTime,
        notified: false,
        ...formValue
      };
      console.log('adding task:', newTask);
      this.tasks = [...this.tasks, newTask];
      this.filteredTasks = this.tasks;
      console.log("Outside arr _:)", this.filteredTasks);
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

  ngOnDestroy() {
    this.inactivitySub?.unsubscribe();
    this.intervalSub?.unsubscribe();
  }

  checkTaskDues() {
    console.log("INSIDE CHECK TASK DUES");
    const now = new Date();
    
    this.filteredTasks.forEach(el => {
      const scheduledTime = new Date(el.dateTime);
      if (scheduledTime <= now && el.notified === false) {
        this.showDialogue(el);
        el.notified = true;
      }
    });
  
    this.tasks = [...this.filteredTasks];
  
    if (typeof window !== 'undefined') {
      localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }
    this.filteredTasks = this.tasks;
    console.log(this.tasks);
    this.cdr.detectChanges();
  }

  // checkTaskDues() {
  //   console.log("INSIDE CHECK TASK DUES");
  //   console.log('Inside Angular zone:', NgZone.isInAngularZone());
  //   const now = new Date();
  //   this.filteredTasks.forEach(el => {
  //     const scheduledTime = new Date(el.dateTime);
  //     if (scheduledTime <= now && el.notified === false) {
  //       console.log("NOTIFIED REALLY :", el.notified);
  //       console.log("NOT NOTIFIED :)", JSON.parse(JSON.stringify(el)));
  //       this.showDialogue(el);
  //       el.notified = true;
  //     }
  //   });
  //   this.tasks = [...this.filteredTasks];

  //   if (typeof window !== 'undefined') {
  //     localStorage.setItem('tasks', JSON.stringify(this.tasks));
  //   }
  //   this.filteredTasks = this.tasks;
  //   // this.cdr.detectChanges();  

  //   // console.log(this.tasks);
  //   // this.filteredTasks = this.tasks;
  // }

  showDialogue(task: TaskForm) {
    console.log("IN HERE SHOW DIALOGUE");
    this.dialogConfig = {
      task: task,
      title: ' Task Due met!',
      message: 'Did you complete it or still procrastinating?'
    };
    this.showReminderDialog = true;
    console.log('Current value ###############################################################:', this.showReminderDialog);
    // this.cdr.detectChanges();  

  }

  onCompleted() {
    this.showReminderDialog = false;
    this.reminderTask = null;
  }

  onProcrastinating() {
    this.showReminderDialog = false;
    this.reminderTask = null;
  }

  // get filteredTasks() {
  //   return this.tasks.filter(task =>
  //     task.title.toLowerCase().includes(this.searchTerm.toLowerCase())
  //   );
  // }

}
