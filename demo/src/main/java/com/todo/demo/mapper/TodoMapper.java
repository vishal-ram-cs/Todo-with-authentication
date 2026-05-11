package com.todo.demo.mapper;

import com.todo.demo.Ido.TodoRequestDto;
import com.todo.demo.Ido.TodoResponseDto;
import com.todo.demo.modules.Todo;
import org.springframework.stereotype.Component;

@Component
public class TodoMapper {

    public TodoResponseDto todoResponseDto(Todo todo) {
        if (todo == null) return null;
        return new TodoResponseDto(todo.getId(), todo.getTitle(), todo.isCompleted());
    }

    public Todo toEntity(TodoRequestDto dto) {
        if (dto == null) return null;
        Todo todo = new Todo();
        todo.setTitle(dto.getTitle());
        todo.setCompleted(dto.isCompleted());
        return todo;
    }
}
