import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Manager from './components/Manager'
import Footer from './components/Footer'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className= ' min-h-[86vh] flex-col'>
    <Navbar />

<Manager/>
    </div>
    <Footer />
    </>
  )
}

export default App
