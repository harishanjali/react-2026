import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Main from './components/MainContent'
import Footer from './components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <h1>Hello World!!!</h1> */}
      <div className='container'>
      <Header/>
      <Sidebar/>
      <Main uname='dastagiri'/>
      <Footer/>
      </div>
    </>
  )
}

export default App
