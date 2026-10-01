import { Component, OnInit } from '@angular/core';
import { FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { task } from '../task';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule,ReactiveFormsModule],
  selector: 'app-tasks',
  styleUrl: './tasks.css',
  templateUrl: './tasks.html',
})
export class Tasks implements OnInit {
  taskNameControl=new FormControl('',[Validators.required,Validators.minLength(3)]);
  today=new Date();

  constructor(public task: task){}

  ngOnInit(){
    console.log('App component initialized.Current tasks:',this.task.tasks);
  }

  onAddTask(){
    const value=this.taskNameControl.value?.trim();
    if(value && this.taskNameControl.valid){
    this.task.addTask(value);
    this.taskNameControl.setValue('');
  }
}
 
}
