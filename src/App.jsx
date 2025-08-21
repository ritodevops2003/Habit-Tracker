import { use, useState } from "react";
import reactLogo from "./assets/react.svg";
import deleteIcon from "./assets/delete.png";
import viteLogo from "/vite.svg";
import "./App.css";
import Checkbox from "@mui/material/Checkbox";
import { style } from "@mui/system";
import LinearProgress from "@mui/material/LinearProgress";
function App() {
  return (
    <>
      <Input />
      {/* <Todos /> */}
    </>
  );
}

function Input() {
  const [name, setName] = useState("");
  const [inputDate, setInputDate] = useState("");

  const [todos, setTodos] = useState([
    { key: 1, title: "go to gym", days: 30, completed: 0 },
    { key: 2, title: "build projects", days: 30, completed: 0 },
  ]);

  function handleChangeName(e) {
    setName(e.target.value);
  }

  function handleChangeDays(e) {
    setInputDate(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newtodo = {
      key: todos.length + 1,
      title: name,
      days: inputDate ? parseInt(inputDate) : 21,
      completed: 0,
    };
    setTodos((prevItems) => [...prevItems, newtodo]);
    setInputDate(0);
    setName("");
  }

  function handleHabitCompleted(key) {
    setTodos((prevTodos) => {
      return prevTodos.map((todo) => {
        if (todo.key === key) {
          //delete the habit when it is completed
          if (todo.completed >= todo.days) {
            setTodos((prevTodos) =>
              prevTodos.filter((todo) => todo.key !== key)
            );
          }

          return { ...todo, completed: todo.completed + 1 };
        } else {
          return todo;
        }
      });
    });
  }

  function deleteHabit(key) {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.key !== key));
  }

  function resetHabbit(key) {
    setTodos((prevTodos) => {
      return prevTodos.map((todo) => {
        if (todo.key === key) {
          return { ...todo, completed: 0 };
        } else {
          return todo;
        }
      });
    });
  }
  return (
    <div>
      <h1>Habit Tracking</h1>
      <form onSubmit={handleSubmit}>
        <label>
          <span style={{ marginRight: "10px" }}>Enter Habit</span>
          <input type="text" value={name} onChange={handleChangeName} />
        </label>
        <br></br>
        <label>
          <span style={{ marginRight: "10px" }}>Enter Days</span>
          <input type="number" value={inputDate} onChange={handleChangeDays} />
        </label>
        <br />
        <input type="submit" value="Add Habit" />
      </form>
      <ul style={{ listStyleType: "none" }}>
        {todos.map((todo) => {
          return (
            <li>
              <button onClick={() => resetHabbit(todo.key)}>🗘</button>
              <button onClick={() => deleteHabit(todo.key)}>
                <img
                  src={deleteIcon}
                  alt="delete"
                  style={{ width: "10px", height: "10px" }}
                />
              </button>
              {todo.title} {todo.completed}/{todo.days}
              <button onClick={() => handleHabitCompleted(todo.key)}>✔</button>
              <br />
              <LinearProgress
                variant="determinate"
                value={(todo.completed / todo.days) * 100}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default App;
