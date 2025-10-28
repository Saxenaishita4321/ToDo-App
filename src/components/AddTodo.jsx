import { useState,useRef, useContext } from "react";
import { MdOutlinePlaylistAdd } from "react-icons/md";
import { TodoItemsContext } from "../store/Todo-Item.store";

/*const AddTodo = ({onNewItem}) => {

  //  const [todoName, setTodoName] = useState("");
  // const [dueDate, setDueDate] = useState("");
  const todoNameElement = useRef();
  const  dueDateElememnt = useRef();
  // const noOfUpdates = useRef(0);

  // const handleNameChange = (event) => {
  //   setTodoName(event.target.value);
      //  noOfUpdates.current += 1;
  // };

  // const handleDateChange = (event) => {
  //   setDueDate(event.target.value);
  //console.log(`noOfUpdates are: ${noOfUpdates.current});
  // };

  const handleAddButtonClicked = (e) => {
    e.preventDefault();
    // onNewItem(todoName, dueDate);
    // setDueDate("");
    // setTodoName("");
    const todoName = todoNameElement.current.value;
    const dueDate = dueDateElememnt.current.value;
    todoNameElement.current.value = "";
    dueDateElememnt.current.value = "";
    onNewItem(todoName,dueDate);
  };*/

  const AddTodo = () => {
  const { addNewItem } = useContext(TodoItemsContext);
  const [todoName, setTodoName] = useState("");
  const [dueDate, setDueDate] = useState("");

  const handleNameChange = (event) => {
    setTodoName(event.target.value);
  };

  const handleDateChange = (event) => {
    setDueDate(event.target.value);
  };

  const handleAddButtonClicked = (e) => {
    e.preventDefault(); // ✅ stops form from refreshing the page
    if (todoName.trim() === "" || dueDate.trim() === "") return;
    addNewItem(todoName, dueDate);
    setTodoName("");
    setDueDate("");
  };

  return (
    <div className="container text-center">
      <form className="row kr-row" onSubmit={handleAddButtonClicked}>
        <div className="col-6">
          <input
            type="text"
            placeholder="Enter Todo here"
            value={todoName}
            onChange={handleNameChange}
          />
        </div>
        <div className="col-4">
          <input
            type="date"
            value={dueDate} // ✅ controlled input (added)
            onChange={handleDateChange}
          />
        </div>
        <div className="col-2">
          <button type="submit" className="btn btn-success kr-button">
            <MdOutlinePlaylistAdd />
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTodo;