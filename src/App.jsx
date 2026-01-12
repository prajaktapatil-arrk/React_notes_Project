import React from "react";
import { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    const copyTask = [...task];

    copyTask.push({ title, details });
    console.log(copyTask);
    console.log(task);

    setTask(copyTask);
    setTitle("");
    setDetails("");
  };

  const deleteNotes = (idx) => {
    const copyTask = [...task];
    console.log("Note Deleted");
    console.log(copyTask);
    console.log(copyTask[idx]);
    copyTask.splice(idx, 1);
    setTask(copyTask);
  };

  return (
    <div className="h-screen bg-black text-white p-10 lg:flex flex w-full align-middle justify-center">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        action=""
        className="flex items-start justify-between p-10 "
      >
        <div className="flex items-start flex-col w-1/2  gap-5">
          <h1 className="px-5 w-full font-medium py-2 border-2">Add Notes</h1>
          {/* pahela input for heading */}
          <input
            type="text"
            placeholder="Enter Notes Heading"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
            }}
            className="px-5 w-full py-2 border-2 rounded outline-none font-medium
      "
          />
          {/* Detail wala input */}
          <textarea
            type="text"
            className="px-5 h-30 py-2 w-full border-2 rounded font-medium"
            placeholder="Write Details"
            value={details}
            onChange={(e) => {
              setDetails(e.target.value);
            }}
          />
          <button className="active:bg-gray-400 bg-white w-full text-black py-2 rounded font-medium">
            Add Notes
          </button>
        </div>
        {/* <img
          className="h-58"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsQzmHnsbpz4xMJy6CHv8St9hyCPmGl-WCtA&s"
        /> */}
      </form>
      <div className="lg:w-1/2 flex lg:border-l-2 flex-wrap gap-5 p-10  lg:w-1/2 flex-col">
        <h1 className="text-3xl font-bold">Your Notes</h1>
        <br />
        <div className="flex flex-wrap items-start gap-5 mt-5 overflow-auto h-full ">
          {task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className="
               flex pt-9 pb-3 justify-between flex-col item-start relative h-52 w-40 rounded-2xl bg-white text-black py-10  px-10 bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTARgqy5O_ouh4tuHokOZreTkQcLyLuOX3lnQ&s')] bg-cover bg-center "
              >
                <div>
                  <h3 className="leading-tight text-xl font-bold">
                    {elem.title}
                  </h3>
                  <p className="mt-2 font-medium texts-gray-700">
                    {elem.details}
                  </p>
                </div>
                <button
                  onClick={() => deleteNotes(idx)}
                  className="cursor-pointer active-scale-95 w-full bg-red-500 text-white flex p-2 text-xs rounded-2xl font-bold text-center align-middle justify-center"
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
