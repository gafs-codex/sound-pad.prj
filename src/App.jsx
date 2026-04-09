import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
// import './App.css'
import './pads.css'
import pads from './pads'
import Pad from './components/Pad'

function App(props) {
  const [pad, setPad] = useState(pads);




  function toggle(id) {
    setPad((prev) => {
      return prev.map((item) => {
        return item.id === id ? { ...item, on: !item.on } : item
      })
    })
  }


  const padEl = pad.map((pad) => {
    // const styles = {
    //   backgroundColor: pad.id % 2 === 0 ? "#6467f2"
    //     : props.darkMode ? "#222222" : "#cccccc"
    // }
    // return <button style={styles} key={pad.id}></button>
    return <Pad toggle={toggle} id={pad.id} key={pad.id} color={pad.color} isOn={pad.on} />
  })

  return (
    <main>
      <div className="pad-container">
        {/* <button>s go here */}
        {padEl}
      </div>
    </main>
  )
}



export default App;
