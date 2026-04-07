import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { DialogConfig } from '../tasklist/DailogConfig';

@Component({
  selector: 'app-alert-dialogue',
  standalone: false,
  templateUrl: './alert-dialogue.html',
  styleUrl: './alert-dialogue.scss',
})
export class AlertDialogue{
  

  @Input() config: DialogConfig | null = null;
  
  @Input() set visible(val: boolean) {
    console.log('AlertDialogue received visible:XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX', val);
    this._visible = val;
  }
  get visible() { return this._visible; }
  private _visible = false;

  @Output() completed = new EventEmitter<void>();
  @Output() procrastinating = new EventEmitter<void>();

  onCompleted() {
    this.completed.emit();
  }

  onProcrastinating() {
    this.procrastinating.emit();
  }

}
