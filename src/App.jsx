import { useState } from "react";
import { AddToDos } from "./Components/AddToDos/AddToDos";
import { ToDos } from "./Components/ToDos/ToDos";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [toDos, setTodDos] = useState([]);


  const handleChangheText = (e) => {
    setText(e.target.value);
  };


  const addToDo = () => {
    if (text.trim()) {
      setTodDos((prev) => {
        return [...prev, { id: Date.now(), title: text, isDone: false }];
      });
      setText("");
    }
  };


  const handleRemove = (id) => {
    setTodDos(toDos.filter((elm) => elm.id !== id));
  };


  const changeIsDone = (id) => {
    setTodDos(
      toDos.map((elm) => {
        if (elm.id === id) {
          return {
            ...elm,
            isDone: !elm.isDone,
          };
        } else {
          return elm;
        }
      })
    );
  };

  
  return (
    <header>
      <div className="container">
        <div className="add">
          <AddToDos
            text={text}
            handleChangheText={handleChangheText}
            addToDo={addToDo}
          />
        </div>

        <div className="To">
          {toDos.map((elm) => (
            <ToDos
              elm={elm}
              changeIsDone={changeIsDone}
              handleRemove={handleRemove}
            />
          ))}
        </div>
      </div>
    </header>
  );
}

export default App;
