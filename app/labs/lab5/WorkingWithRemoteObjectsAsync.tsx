"use client";

import axios from "axios";
import * as client from "./client";
import { useEffect, useState } from "react";
import { FaPencilAlt, FaPlusCircle, FaTrash } from "react-icons/fa";
import { TiDelete } from "react-icons/ti";

type Assignment = { id?: number; title?: string; [key: string]: unknown };

type Todo = {
  id: number;
  title: string;
  completed: boolean;
  editing?: boolean;
};

export default function WorkingWithRemoteObjectsAsync() {
  const [assignment, setAssignment] = useState<Assignment>({});
  const [todos, setTodos] = useState<Todo[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const updateTitle = async () => {
    setAssignment(await client.updateTitle(assignment.title ?? ""));
  };
  
  const createNewTodo = async () => {
    setTodos(await client.createNewTodo());
  };
  const postNewTodo = async () => {
    const newTodo = await client.postNewTodo({
      title: "New Posted Todo",
      completed: false,
    });
    setTodos([...todos, newTodo]);
  };
  const deleteTodo = async (todo: Todo) => {
    try {
      await client.deleteTodo(todo);
      setTodos(todos.filter((t) => t.id !== todo.id));
      setErrorMessage(null);
    } catch (error) {
      setErrorMessage(
        axios.isAxiosError(error)
          ? (error.response?.data?.message ?? error.message)
          : "Unable to delete todo"
      );
    }
  };
  const editTodo = (todo: Todo) => {
    setTodos(
      todos.map((t) => (t.id === todo.id ? { ...todo, editing: true } : t))
    );
  };
  const updateTodo = async (todo: Todo) => {
    await client.updateTodo(todo);
    setTodos(todos.map((t) => (t.id === todo.id ? todo : t)));
  };
  const removeTodo = async (todo: Todo) => {
    setTodos(await client.removeTodo(todo));
  };
  useEffect(() => {
    client.fetchAssignment().then(setAssignment);
    client.fetchTodos().then(setTodos);
  }, []);

  return (
    <div id="wd-working-with-remote-objects-async">
      <h3>Working with Remote Objects (Async)</h3>
      <h4>Modifying Properties</h4>
      <input
        id="wd-assignment-title-async"
        className="form-control w-75 mb-2"
        value={assignment.title ?? ""}
        onChange={(e) => setAssignment({ ...assignment, title: e.target.value })}
      />
      <button
        id="wd-update-assignment-title-async"
        type="button"
        className="btn btn-primary me-2"
        onClick={updateTitle}
      >
        Update Title
      </button>
      <button
        id="wd-fetch-assignment-async"
        type="button"
        className="btn btn-secondary"
        onClick={() => client.fetchAssignment().then(setAssignment)}
      >
        Fetch Assignment
      </button>
      <pre>{JSON.stringify(assignment, null, 2)}</pre>
      <hr />
      <h4>
        Todos{" "}
        <FaPlusCircle
          onClick={createNewTodo}
          id="wd-create-todo"
          className="text-success"
          style={{ cursor: "pointer" }}
        />{" "}
        <FaPlusCircle
          onClick={postNewTodo}
          id="wd-post-todo"
          className="text-primary"
          style={{ cursor: "pointer" }}
        />
      </h4>
      {errorMessage && (
        <p id="wd-todo-error-message" className="alert alert-danger py-2">
          {errorMessage}
        </p>
      )}
      <ul className="list-group">
        {todos.map((todo) => (
          <li key={todo.id} className="list-group-item">
            <input
              type="checkbox"
              className="form-check-input me-2"
              checked={todo.completed}
              onChange={(e) =>
                updateTodo({ ...todo, completed: e.target.checked })
              }
            />
            {todo.editing ? (
              <input
                className="form-control d-inline w-50"
                autoFocus
                value={todo.title}
                onChange={(e) =>
                  setTodos(
                    todos.map((t) =>
                      t.id === todo.id ? { ...todo, title: e.target.value } : t
                    )
                  )
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    updateTodo({ ...todo, editing: false });
                  }
                }}
              />
            ) : (
              <span
                className={todo.completed ? "text-decoration-line-through" : ""}
              >
                {todo.title}
              </span>
            )}
            <FaPencilAlt
              onClick={() => editTodo(todo)}
              id="wd-edit-todo"
              className="text-primary ms-2"
              style={{ cursor: "pointer" }}
            />
            <TiDelete
              onClick={() => deleteTodo(todo)}
              id="wd-delete-todo"
              className="float-end text-danger fs-4 ms-2"
              style={{ cursor: "pointer" }}
            />
            <FaTrash
              onClick={() => removeTodo(todo)}
              id="wd-remove-todo"
              className="float-end text-danger"
              style={{ cursor: "pointer" }}
            />
          </li>
        ))}
      </ul>
      <hr />
    </div>
  );
}
