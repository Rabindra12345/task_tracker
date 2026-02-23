import { Component,Output,EventEmitter, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { debounceTime } from 'rxjs/operators';



@Component({
  selector: 'app-app-search',
  standalone: false,
  templateUrl: './app-search.html',
  // template: `
  // <input type="text"
  //        (input)="onSearch($event)"
  //        placeholder="Search tasks..." />`,
  styleUrl: './app-search.scss',
})
export class AppSearch implements OnInit{

  @Output() search = new EventEmitter<string>();

  searchSubject = new Subject<string>();

  subscription: any;



  // onSearch(event: any) {
  //   this.search.emit(event.target.value);
  // }

  // ngOnInit(): void {
  //   this.searchSubject.pipe(debounceTime(400)).subscribe(query => {
  //     this.search.emit(query);
  //   });
  // }

  // onSearch(event: any) {
  //   this.searchSubject.next(event.target.value);
  // }


  // onEnter(event: any) {
  //   this.searchSubject.next(event.target.value); // instant, bypasses debounce wait
  //   this.searchSubject.pipe(debounceTime(0)); // no wait
  //   this.search.emit(event.target.value); // emit immediately
  // }


  // ngOnInit(): void {
  //   this.searchSubject.pipe(debounceTime(5000)).subscribe(query => {
  //     this.search.emit(query);  // fires after 5 sec of no typing
  //   });
  // }
  
  // onSearch(event: any) {
  //   this.searchSubject.next(event.target.value); // goes through 5 sec debounce
  // }
  
  // // onEnter(event: any) {
  // //   this.searchSubject.complete(); // cancel any pending debounce
  // //   this.search.emit(event.target.value); // emit instantly, skip wait
  // // }

  // onEnter(event: any) {
  //   // this.searchSubject.next(''); // flush/reset the debounce timer
  //   this.search.emit(event.target.value); // emit instantly
  // }


  ngOnInit(): void {
    this.subscription = this.searchSubject.pipe(debounceTime(5000)).subscribe(query => {
      this.search.emit(query);
    });
  }
  
  onSearch(event: any) {
    console.log('🔤 onSearch fired - value:', event.target.value);

    this.searchSubject.next(event.target.value);
  }
  
  onEnter(event: any) {
    console.log('⏎ onEnter fired - value:', event.target.value);
    this.subscription.unsubscribe(); 
    this.search.emit(event.target.value); 
    
    this.subscription = this.searchSubject.pipe(debounceTime(5000)).subscribe(query => {
      console.log('⏰ debounce fired - value:', query);
      this.search.emit(query);
    });
  }

}
