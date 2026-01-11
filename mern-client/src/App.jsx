import { useState } from 'react' 
import './App.css'
import { Outlet } from 'react-router-dom'
import NavBar from './components/NavBar'
import FooterPart from './components/FooterPart'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <NavBar/>
    <div className='min-h-screen'>
      <Outlet/>
    </div>
    <FooterPart/>
    </>
  )
}

export default App
