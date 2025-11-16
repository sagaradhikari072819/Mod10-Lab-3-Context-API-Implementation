import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
//new lab10.3
import { TodosProvider } from './Context/TodosContext.tsx'
import { FilterProvider } from './Context/FilterContext.tsx'
import { ThemeProvider } from './Context/ThemContext.tsx'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TodosProvider>
      <FilterProvider> 
        <ThemeProvider>    
      <App />
      </ThemeProvider>
       </FilterProvider>
    </TodosProvider>    
  </StrictMode>,
)