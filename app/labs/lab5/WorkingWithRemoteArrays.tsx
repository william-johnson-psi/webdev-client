"use client";

import { useState } from "react";

export default function WorkingWithRemoteArrays() {
  const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
  const API = `${HTTP_SERVER}/lab5/todos`;
  const [todo, setTodo] = useState({
    id: "1",
    title: "Learn Node",
    description: "Create a Node HTTP server",
    completed: false,
  });

  return (
    <div id="wd-working-with-arrays">
      <h3>Working with Arrays</h3>
      <h4>Retrieving Arrays</h4>
      <a id="wd-retrieve-todos" href={API}>
        Get Todos
      </a>
      <a id="wd-retrieve-completed-todos" href={`${API}?completed=true`}>
        Get Completed Todos
     </a>
      <hr />
      <h4>Retrieving an Item from an Array by ID</h4>
      <a id="wd-retrieve-todo-by-id" className="btn btn-primary float-end" href={`${API}/${todo.id}`}>
        Get Todo by ID
      </a>
      <a id="wd-create-todo" href={`${API}/create`}>Create Todo</a>
      <a id="wd-remove-todo" href={`${API}/${todo.id}/delete`}>
        Remove Todo with ID = {todo.id}
    </a>
      <input
        id="wd-todo-id"
        className="form-control w-50"
        value={todo.id}
        onChange={(e) => setTodo({ ...todo, id: e.target.value })}
      />
      
      <hr />
      <h4>Updating an Item in an Array</h4>
      <a
        id="wd-update-todo-title"
        className="btn btn-primary float-end"
        href={`${API}/${todo.id}/title/${encodeURIComponent(todo.title)}`}
      >
        Update Todo
      </a>
      <input
        className="form-control w-25 d-inline me-2"
        value={todo.id}
        onChange={(e) => setTodo({ ...todo, id: e.target.value })}
      />
      <input
        className="form-control w-50 d-inline"
        value={todo.title}
        onChange={(e) => setTodo({ ...todo, title: e.target.value })}
      />
      <hr />
      <h4>Editing Description and Completed</h4>
      <input
        id="wd-todo-description"
        className="form-control w-50 d-inline me-2"
        value={todo.description}
        onChange={(e) => setTodo({ ...todo, description: e.target.value })}
      />
      <a
        id="wd-update-todo-description"
        className="btn btn-primary me-2"
        href={`${API}/${todo.id}/description/${encodeURIComponent(todo.description)}`}
      >
        Describe Todo ID = {todo.id}
      </a>
      <br />
      <label className="me-2">
        <input
          id="wd-todo-completed"
          type="checkbox"
          className="form-check-input me-1"
          checked={todo.completed}
          onChange={(e) => setTodo({ ...todo, completed: e.target.checked })}
        />
        Completed
      </label>
      <a
        id="wd-update-todo-completed"
        className="btn btn-primary"
        href={`${API}/${todo.id}/completed/${todo.completed}`}
      >
        Complete Todo ID = {todo.id}
      </a>
      <hr />
    </div>
  );
}
