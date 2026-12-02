"use client";

import axios from "axios";
import { useEffect, useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const TODOS_API = `${HTTP_SERVER}/lab6/todos`;

type Todo = { _id: string; title: string; completed: boolean };

export default function Todos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("Learn Mongoose");
  const [error, setError] = useState("");

  const run = async (action: () => Promise<void>) => {
    setError("");
    try {
      await action();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  };

  const findAll = () =>
    run(async () => {
      const { data } = await axios.get<Todo[]>(TODOS_API);
      setTodos(data);
    });

  const findCompleted = () =>
    run(async () => {
      const { data } = await axios.get<Todo[]>(TODOS_API, {
        params: { completed: true },
      });
      setTodos(data);
    });

  const create = () =>
    run(async () => {
      const { data } = await axios.post<Todo>(TODOS_API, {
        title,
        completed: false,
      });
      setTodos((prev) => [...prev, data]);
    });

  const toggle = (todo: Todo) =>
    run(async () => {
      const { data } = await axios.put<Todo>(`${TODOS_API}/${todo._id}`, {
        completed: !todo.completed,
      });
      setTodos((prev) => prev.map((t) => (t._id === data._id ? data : t)));
    });

  const remove = (todo: Todo) =>
    run(async () => {
      await axios.delete(`${TODOS_API}/${todo._id}`);
      setTodos((prev) => prev.filter((t) => t._id !== todo._id));
    });

  useEffect(() => {
    axios
      .get<Todo[]>(TODOS_API)
      .then(({ data }) => setTodos(data))
      .catch((e) => setError(e instanceof Error ? e.message : String(e)));
  }, []);

  return (
    <div id="wd-lab6-todos">
      <h3>Lab 6 todos (Mongoose CRUD)</h3>
      <button type="button" id="wd-lab6-find-all" onClick={findAll}>
        Find all
      </button>{" "}
      <button type="button" id="wd-lab6-find-completed" onClick={findCompleted}>
        Find completed
      </button>
      <div>
        <input
          id="wd-lab6-todo-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />{" "}
        <button
          type="button"
          id="wd-lab6-create"
          onClick={create}
          disabled={!title.trim()}
        >
          Create
        </button>
      </div>
      {error && <p style={{ color: "red" }}>Request failed: {error}</p>}
      <ul>
        {todos.map((todo) => (
          <li key={todo._id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggle(todo)}
            />{" "}
            {todo.title}{" "}
            <button type="button" onClick={() => remove(todo)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
