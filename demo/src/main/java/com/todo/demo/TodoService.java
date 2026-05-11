package com.todo.demo;

import com.todo.demo.Ido.TodoRequestDto;
import com.todo.demo.Ido.TodoResponseDto;
import com.todo.demo.Ido.TodoUpdateDto;
import com.todo.demo.customException.IdNotFoundException;
import com.todo.demo.mapper.TodoMapper;
import com.todo.demo.modules.Todo;
import com.todo.demo.repo.TodoRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TodoService {

    private final TodoRepository todoRepository;
    private final TodoMapper todoMapper;

    public TodoService(TodoRepository todoRepository, TodoMapper todoMapper) {
        this.todoRepository = todoRepository;
        this.todoMapper = todoMapper;
    }

    public TodoResponseDto getTodoByid(long id) {
        Todo todo = todoRepository.findById(id)
                .orElseThrow(() -> new IdNotFoundException("there is no id like that"));
        return todoMapper.todoResponseDto(todo);
    }

    public TodoResponseDto createTodo(TodoRequestDto dto) {
        Todo todo = todoMapper.toEntity(dto);
        Todo created = todoRepository.save(todo);
        return todoMapper.todoResponseDto(created);
    }

    public TodoResponseDto updateTodo(TodoUpdateDto dto) {
        Todo existing = todoRepository.findById(dto.getId())
                .orElseThrow(() -> new IdNotFoundException("the id is not found"));

        existing.setTitle(dto.getTitle());
        existing.setCompleted(dto.isCompleted());

        return todoMapper.todoResponseDto(todoRepository.save(existing));
    }

    public void deleteTodo(long id) {
        todoRepository.deleteById(id);
    }

    public List<TodoResponseDto> getAlltodoos() {
        return todoRepository.findAll()
                .stream()
                .map(todoMapper::todoResponseDto)
                .toList();
    }

    public Page<TodoResponseDto> todoInPage(int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return todoRepository.findAll(pageable)
                .map(todoMapper::todoResponseDto);
    }
}
