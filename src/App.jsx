import AddTodo from "./components/AddTodo"
import AppName from "./components/AppName"
import TodoItem1 from "./components/TodoItem1"
import "./App.css"
import ItemsList from "./components/ItemsList"
import WelcomeMessage from "./components/WelcomeMessage"
import TodoItemsContextProvider from "./store/Todo-Item.store"


const App = () => {
  // const initialTodoItems = [
  //   {
  //     name: "Buy Milk",
  //     dueDate: '11/10/2025',
  //   },
  //   {
  //     name: "Go to College",
  //     dueDate: '11/10/2025',
  //   },
  //   {
  //     name: "Like This vedio",
  //     dueDate: 'right now',
  //   }
  // ];


//const [todoItems,setTodoItems] = useState([]);//we can pass initialItems in place of []
// const handleNewItem = (itemName,itemDueDate)=>{
//   console.log(`New Item Added: ${itemName} Date: ${itemDueDate}`);
//   const newTodoItems = [
//       ...todoItems,
//       { name: itemName, dueDate: itemDueDate },
//     ];
//     setTodoItems(newTodoItems);
// };


/*const addNewItem = (itemName, itemDueDate)=>{
  setTodoItems((currValue) => [
    ...currValue,
    {name: itemName, dueDate: itemDueDate},
  ]);
};*/

  
  return (
    <TodoItemsContextProvider>
      <center className="todo-container">
        <AppName/>
        <AddTodo/>
        <WelcomeMessage></WelcomeMessage>
        <ItemsList></ItemsList>
        <TodoItem1/>
           <div className="row kr-row">
                <div className="col-6">Go to College</div>
                <div className="col-4">13/10/2025</div>
           <div className="col-2">
              <button type="button" className="btn btn-danger kr-button">Delete</button>
           </div>
           </div>
      </center>
    </TodoItemsContextProvider>
  );
};

export default App
