import { Injectable, signal } from "@angular/core";
import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import { TaskItem } from "./task-items";

@Injectable({
    providedIn:'root'
})
export class task{
    tasks = signal<TaskItem[]>([]);
    loading = signal(false);
    errorMessage = signal('');

    constructor(private http: HttpClient) {}

    loadTasks(){
        this.loading.set(true);
        this.errorMessage.set('');

        this.http.get<TaskItem[]>('https://jsonplaceholder.typicode.com/todos?_limit=5')
            .subscribe({
                next: data => {
                    this.tasks.set(data);
                    this.loading.set(false);
                },
                error: (err: HttpErrorResponse) => {
                    if (err.status === 0) {
                        this.errorMessage.set('Cannot reach the server. Please check your internet.');
                    } else {
                        this.errorMessage.set('Could not load tasks (error ' + err.status + ').');
                    }
                    this.loading.set(false);
                }
            });
    }

    addTask(taskName:string){
        if(taskName.trim()){
            this.http.post<TaskItem>('https://jsonplaceholder.typicode.com/todos', { title: taskName, completed: false })
                .subscribe(created => {
                    this.tasks.update(list => [...list, created]);
                });
        }
    }

    removeTask(item:TaskItem){
        this.http.delete('https://jsonplaceholder.typicode.com/todos/' + item.id)
            .subscribe(() => {
                this.tasks.update(list => list.filter(t => t !== item));
            });
    }

    toggleCompleted(item:TaskItem){
        const updated = { ...item, completed: !item.completed };
        this.http.put<TaskItem>('https://jsonplaceholder.typicode.com/todos/' + item.id, updated)
            .subscribe(result => {
                this.tasks.update(list => list.map(t => t === item ? result : t));
            });
    }
}