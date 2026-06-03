using Microsoft.AspNetCore.Mvc;

namespace TodoApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TodoController : ControllerBase
{
  // in memory data store fot simplicity
  private static readonly List<TodoItem> Todos = new()
  {
    new TodoItem { Id = 1, Title = "Learn .NET Core Architecture", IsCompleted = false},
    new TodoItem { Id = 2, Title = "Master React Hooks", IsCompleted = false}
  };

  [HttpGet]
  public ActionResult<IEnumerable<TodoItem>> GetAll() => Ok(Todos);

  [HttpPost]
  public ActionResult<TodoItem> Create(TodoItem item)
  {
    item.Id = Todos.Count > 0 ? Todos.Max(t => t.Id) + 1 : 1;
    Todos.Add(item);
    return CreatedAtAction(nameof(GetAll), new { id = item.Id}, item);
  }

  [HttpDelete("{id}")]
  public IActionResult Delete(int id)
  {
    var todo = Todos.FirstOrDefault(t => t.Id == id);
    if(todo == null) return NotFound();

    Todos.Remove(todo);
    return NoContent();
  }
}
