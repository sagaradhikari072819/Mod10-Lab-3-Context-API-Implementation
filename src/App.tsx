
import './App.css'
import TodoList from './Components/TodosList'
import FilterControls from './Components/FilterControls'
import ThemeToggle from './Components/ThemeToggle'
import TodoInput from './Components/TodosInput'

function App() {
  

  return (
    <>
     <h1>Todo App (Context API)</h1>
     <ThemeToggle/>
     <hr />
      
      <TodoInput text={""}/>
     <FilterControls/>    
     <TodoList/>
     
     
    </>
  )
}

export default App