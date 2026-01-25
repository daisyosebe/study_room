import './App.css';
import Clock from './main/clock/Clock';
import Tasks from './main/tasks/Tasks';

function App() {
  return (
    <div className="App">
      <header className="App-header">
          STUDY ROOM
      </header>
      <div className='title'>
        Welcome to the Study Room!
      </div>
      <div className='middle'>
        <div className='timer'>
          <Clock initialMinutes={2} initialSeconds={30}/>
        </div>
        <div className='timerFunctions'>start</div>
        <div>
          <Tasks/>
        </div>
      </div>
    </div>
  );
}

export default App;
