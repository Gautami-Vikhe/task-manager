import { Injectable ,signal} from "@angular/core";
import {HttpClient} from "@angular/common/http";
import { TaskItem } from "./task-items";

@Injectable({
    providedIn:'root'
})
export class task{
    tasks=signal<TaskItem[]>([]);

    constructor(private http:HttpClient){}

    loadTasks(){
        this.http.get<TaskItem[]>('https://jsonplaceholder.typicode.com/todos?_limit=5')
        .subscribe(data=>{
            this.tasks.set(data);
        });
    }

    addTask(taskName:string){
        if(taskName.trim()){
            this.http.post<TaskItem>('https://jsonplaceholder.typicode.com/todos', {title: taskName, completed:false})
                .subscribe(created=>{
                    this.tasks.update(list =>[...list,created]);
                });
        }
    }
    removeTask(item:TaskItem){
        this.http.delete('https://jsonplaceholder.typicode.com/todos/' + item.id)
        .subscribe(()=>{
            this.tasks.update(list =>list.filter(t =>t !==item));
        });
        
    }
    toggleCompleted(item:TaskItem){
        const updated={...item,completed: !item.completed};
        this.http.put<TaskItem>('https://jsonplaceholder.typicode.com/todos/' +item.id,updated)
        .subscribe(result=>{
            this.tasks.update(list => list.map(t => t === item ? result : t));
        });
    }
}