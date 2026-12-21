using Microsoft.AspNetCore.Mvc;
using TaskApi.Models;

namespace TaskApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TasksController : ControllerBase
{
    private static readonly List<TaskItem> tasks = new()
    {
        new TaskItem { Id = 1, Title = "Learn C#" },
        new TaskItem { Id = 2, Title = "Build API", Completed = true }
    };

    [HttpGet]
    public ActionResult<List<TaskItem>> GetAll()
    {
        return Ok(tasks);
    }

    [HttpPost]
    public ActionResult<TaskItem> Create(TaskItem newTask)
    {
        newTask.Id=tasks.Count==0 ? 1 : tasks.Max(t=>t.Id)+1;
        tasks.Add(newTask);
        return StatusCode(201,newTask);
    }
    
    [HttpPut("{id}")]
    public ActionResult Update(int id,TaskItem updatedTask)
    {
        var existing=tasks.FirstOrDefault(t=>t.Id==id);
        if(existing==null)
        {
            return NotFound();
        }

        existing.Title=updatedTask.Title;
        existing.Completed=updatedTask.Completed;
        return NoContent();
    }
}