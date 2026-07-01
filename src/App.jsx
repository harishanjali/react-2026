import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Main from './components/MainContent'
import Footer from './components/Footer'
import { BrowserRouter } from 'react-router-dom'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <h1>Hello World!!!</h1> */}
      <div className='main-container'>
      <BrowserRouter>
        <Header/>
        <Sidebar/>
        <Main uname='Harish'/>
        <Footer/>
      </BrowserRouter>
      </div>
    </>
  )
}

export default App
