import { useReducer, useState } from 'react'
import Reducer from './Reducer/TodoReducer'; 
import './App.css';  

function App() {

  const [task, setTask] = useState("");
  const [editIndex, setEditIndex] = useState(-1);
  const [state, dispatch] = useReducer(Reducer, {
    arr: [
      "want to wake up early",
      "want to eat healthy",
      "want to do exercise",
      "want to read books",
      "Noop just kidding "
    ]
  });

  function AddTask(e){e.preventDefault();

    if(task.trim() === ""){
      alert("Please enter a task");
      return;
    }

    dispatch({type: "Add_Iteam",payload: task});
    setTask("");
  }

  function EditTask(item, index){ 
    setTask(item);
    setEditIndex(index);
  }

  function UpdateTask(){

    dispatch({type: "Update_Iteam",payload: {index: editIndex,newText: task

    }
    });


    setTask("");
    setEditIndex(-1);
  }

  let Result = state.arr.map((item, index) => {

    return(
      <li key={index}>

        {item}

        <button
          onClick={() =>
            dispatch({type: "Delete_Iteam",payload: index
            })
          }
        >
          Delete
        </button>

        <button
          onClick={() => EditTask(item, index)}
        >
          Edit
        </button>

      </li>
    )
  });

  return (
    <div >

      <h1 style={{ textAlign: "center" }}>Todo_app by using UseReduce</h1>

      <form onSubmit={AddTask}>

        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button
          type="submit"
          disabled={editIndex !== -1}
        >
          Add
        </button>

        <button
          type="button"
          disabled={editIndex === -1}
          onClick={UpdateTask}
        >
          Update
        </button>

      </form>

      {Result}

    </div>
  )
}

export default App;