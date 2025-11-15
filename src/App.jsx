function App() {
  return (
    <>
      <center className="todo-container ">
        <h1>TODO APP</h1>
      <div className="container item-row">
        <div className="row item-list">
          <div className="col-sm-6">
            <input type="text" placeholder="Enter Todo here"/>
          </div>
          <div className="col-sm-4">
            <input type="date"/>
          </div>
          <div className="col-sm-2">
            <button type="button" class="btn btn-success butt">Add</button>
          </div>
        </div>
      </div>

      <div className="container item-row">
        <div className="row item-list">
          <div className="col-sm-6">
            Buy Milk
          </div>
          <div className="col-sm-4">
            4/10/2023
          </div>
          <div className="col-sm-2">
           <button type="button" class="btn btn-danger butt">Delete</button>
          </div>
        </div>
      </div>
            <div className="container item-row">
        <div className="row item-list">
          <div className="col-sm-6">
            Go to college
          </div>
          <div className="col-sm-4">
            4/10/2023
          </div>
          <div className="col-sm-2">
           <button type="button" class="btn btn-danger butt">Delete</button>
          </div>
        </div>
      </div>
      </center>
    </>
  );
}

export default App;
