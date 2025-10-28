import { useContext } from 'react'
import { TodoItemsContext } from '../store/Todo-Item.store'
import styles from './ItemsList.module.css'
import TodoItem from "./TodoItem"


const ItemsList = () => {
  const {todoItems} = useContext(TodoItemsContext);
  
  return (
    <div className={styles.itemsContainer}>
       {todoItems.map((item) => (
        <TodoItem 
          key={item.name}
          todoName={item.name} 
          todoDate={item.dueDate} 
        >
        </TodoItem>
        ))}
    </div>
  )
}

export default ItemsList
