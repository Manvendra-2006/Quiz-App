import React from 'react'
import { BrowserRouter ,Routes, Route} from 'react-router-dom'
import Home from './Components/Home'
import Quiz from './Components/quiz'
import Welcome from './Components/Welcom'

const App = () => {
  // localStorage.clear()
  return (
    <div>
      <BrowserRouter>      
      <Routes>
        <Route index element={<Home/>}/>
        <Route path="/Welcome/Quiz" element={<Quiz/>}/>       
        <Route path="/Welcome" element={<Welcome/>}/>
      </Routes>
      </BrowserRouter>    
    </div>
  )
}

export default App