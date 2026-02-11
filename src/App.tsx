import { useState } from 'react'
import './App.css'
import WidgetWeather from './components/WidgetWeather.tsx'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <WidgetWeather location={"Porto Pino, Sardegna"}></WidgetWeather>
      </section>

      
    </>
  )
}

export default App
