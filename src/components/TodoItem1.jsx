

const TodoItem1 = () => {
    let todoName = 'Buy Milk' //dynamic value
    let todoDate = '11/10/2025'
  return (
  <div className="row kr-row">
    <div className="col-6">{todoName}</div>
    <div className="col-4">{todoDate}</div>
    <div className="col-2">
      <button type="button" className="btn btn-danger kr-button">Delete</button>
    </div>
  </div>
  )
}

export default TodoItem1
