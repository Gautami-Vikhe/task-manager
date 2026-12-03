import { Injectable } from "@angular/core";
import {HttpClient} from "@angular/common/http";
import { TaskItem } from "./task-items";

@Injectable({
    providedIn:'root'
})
export class task{
    tasks:string[]=[];

    constructor(private http:HttpClient){}

    loadTasks(){
        this.http.get<TaskItem[]>('https://jsonplaceholder.typicode.com/todos?_limit=5')
        .subscribe(data=>{
            this.tasks=data.map(item=>item.title);
        });
    }

    addTask(taskName:string){
        if(taskName.trim()){
            this.http.post<any>('https://jsonplaceholder.typicode.com/todos', {title: taskName, completed:false})
                .subscribe(created=>{
                    this.tasks.push(created.title);
                });
        }
    }
    removeTask(index:number){
        this.http.delete('https://jsonplaceholder.typicode.com/todos/' + (index+1))
        .subscribe(()=>{
            this.tasks.splice(index,1);
        });
        
    }
}