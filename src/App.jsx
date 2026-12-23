import './App.css'

function App() {

  function showAlert() {
    alert("Hello!")
  }

  return (
    <>
      <h1>Hello World </h1>

      <button onClick={showAlert}>
        Click Me
      </button>
    </>
  )
}

export default App