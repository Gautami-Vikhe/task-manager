import { Component, OnInit } from '@angular/core';
import { FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { task } from '../task';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';


@Component({
  imports: [CommonModule,ReactiveFormsModule,RouterLink],
  selector: 'app-tasks',
  styleUrl: './tasks.css',
  templateUrl: './tasks.html',
})
export class Tasks implements OnInit {
  today=new Date();
  taskNameControl=new FormControl('',[Validators.required,Validators.minLength(3)]);
 
  
  constructor(public task: task){}

  ngOnInit(){
    this.task.loadTasks();
}
  

  onAddTask(){
    const value=this.taskNameControl.value?.trim();
    if(value && this.taskNameControl.valid){
    this.task.addTask(value);
    this.taskNameControl.setValue('');
  }
}
 
}
