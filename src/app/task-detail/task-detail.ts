import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-task-detail',
  styleUrl: './task-detail.css',
  templateUrl: './task-detail.html',
})
export class TaskDetail {
  id: string | null;
  
  constructor(private route:ActivatedRoute){
    this.id=this.route.snapshot.paramMap.get('id');
  }

}
