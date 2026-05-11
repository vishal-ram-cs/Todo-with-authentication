package com.todo.demo.Controller;

import com.todo.demo.Ido.TodoRequestDto;
import com.todo.demo.Ido.TodoResponseDto;
import com.todo.demo.Ido.TodoUpdateDto;
import com.todo.demo.TodoService;
import com.todo.demo.modules.Todo;
import com.todo.demo.repo.TodoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/todo")
public class TodoController {
    private final TodoService todoService;
       public TodoController(TodoService todoService){
           this.todoService=todoService;
       }

    @PostMapping("/create")
     public  ResponseEntity<TodoResponseDto> createId(@RequestBody TodoRequestDto Dto){
        return new ResponseEntity<>(todoService.createTodo(Dto), HttpStatus.CREATED);

    }
    @GetMapping("/{id}")
    public ResponseEntity<TodoResponseDto> getTodoById(@PathVariable Long id){

        return new ResponseEntity<>(todoService.getTodoByid(id),HttpStatus.OK);
    }
    @GetMapping
    public ResponseEntity<List<TodoResponseDto>>  getAllTodoos(){
        return new ResponseEntity<List<TodoResponseDto>>(todoService.getAlltodoos(),HttpStatus.OK);
    }
   @PutMapping("/update")
    public ResponseEntity<TodoResponseDto> updateTodo(@RequestBody TodoUpdateDto updateDto){
        return new ResponseEntity<>(todoService.updateTodo(updateDto),HttpStatus.OK);
   }
   @DeleteMapping("/delete/{id}")
    public void DeleteTodo(@PathVariable long id){
        todoService.deleteTodo(id);
   }
   @GetMapping("/paged")
    public ResponseEntity<Page<TodoResponseDto>> pagedTodo(@RequestParam int page, @RequestParam int size){
        return new ResponseEntity<>( todoService.todoInPage(page , size), HttpStatus.OK);
   }
}
