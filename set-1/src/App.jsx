import './App.css'
import ChildComponent from './components/ChildComponent'
import UserList from './components/UserList'

function App() {
  const name = 'AADITYA KUMAR'
  const age = 20

  return (
    <div className="app">
      <h1>AADITYA KUMAR <br></br>(SET 1)</h1>

      <section className="section">
        <h2>Props</h2>
        <ChildComponent name={name} age={age} />
      </section>

      <section className="section">
        <h2>Fetching Data From API</h2>
        <UserList />
      </section>
    </div>
  )
}

export default App
