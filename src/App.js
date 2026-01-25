import './App.css';
import Tasks from './main/tasks/Tasks';

function App() {
  return (
    <div className="App">
      <header className="App-header">
          STUDY ROOM
      </header>
      <div className='title'>
        Welcome to YOUR Study Room!
      </div>
      <div className='middle'>
        <div className='timer'>
        </div>
        <div>
          <Tasks/>
        </div>
      </div>
    </div>
  );
}

export default App;
