package com.todo.demo.Ido;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Data
@Getter
@AllArgsConstructor
@NoArgsConstructor
public class TodoUpdateDto {
   private long id;
   private String title;
   private boolean isCompleted;
}
