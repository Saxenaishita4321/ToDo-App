import { useContext } from "react";
import { MdDeleteSweep } from "react-icons/md";
import { TodoItemsContext } from "../store/Todo-Item.store";


const TodoItem = ({todoName,todoDate}) => {
  const {deleteItem} = useContext(TodoItemsContext)
  return (
  <div className="row kr-row">
    <div className="col-6">{todoName}</div>
    <div className="col-4">{todoDate}</div>
    <div className="col-2">
      <button type="button" className="btn btn-danger kr-button" onClick={()=>deleteItem(todoName)}><MdDeleteSweep /></button>
    </div>
  </div>

  )
}

export default TodoItem