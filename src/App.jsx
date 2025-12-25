import React, { useRef, useState } from "react";
import Todolist from "./components/Todolist";
import { toast } from "react-toastify";

const App = () => {
  const [toDoList, setToDoList] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const inputRef = useRef(null);

  function SaveList(e) {
    e.preventDefault();

    let Todoname = inputValue.trim();
    if (Todoname == "") {
      return;
    } else {
      if (editIndex !== null) {
        let updateItem = [...toDoList];
        updateItem[editIndex] = Todoname;
        setToDoList(updateItem);
        toast.success("Updated successfully...");
        setEditIndex(null);
        setInputValue("");
      } else {
        if (!toDoList.includes(Todoname)) {
          let MainList = [...toDoList, Todoname];
          setToDoList(MainList);
          setInputValue("");
          toast.success("Todo Created Successfully...");
          console.log(MainList);
        } else {
          alert(" To-Do-List Already exist");
        }
      }
    }
  }

  function handleEdit(index) {
    setEditIndex(index);
    setInputValue(toDoList[index]);
    inputRef.current.focus();
  }

  return (
    <div className="w-full h-full  flex">
      <div className="w-[90%] md:w-[80%] bg-linear-to-br from-[#1d1d1d] to-[#747373] m-auto mt-20 rounded-xl">
        <h1 className="text-center text-5xl font-bold underline text-white mt-5">
          To-Do-List
        </h1>

        <form
          action=""
          onSubmit={SaveList}
          className="mb-5 flex justify-center mt-10 p-2 md:p-1"
        >
          <input
            type="text"
            ref={inputRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Add your list ...."
            className="w-[70%] bg-white border p-5 text-xl border-blue-950 outline-none shadow-lg shadow-blue-900 h-13.75 rounded-l-md"
          />
          <button className="border hover:scale-105 transition   px-10 py-2 border-blue-900 cursor-pointer rounded-r-md bg-linear-to-br from-blue-900 to-blue-600 shadow-lg shadow-blue-900 text-white font-bold text-lg active:bg-slate-700">
            ADD
          </button>
        </form>
        <div className="mt-10 mb-9">
          {toDoList.map((item, index) => {
            return (
              <Todolist
                key={index}
                value={item}
                indexNumber={index}
                setToDoList={setToDoList}
                toDoList={toDoList}
                onEdit={handleEdit}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
