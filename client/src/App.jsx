import { useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Founders from './components/Founders'
import EventContainer from './components/EventContainer'
import Events from './components/Events'
import Footer from './components/Footer'
import ImgList from './components/ImageList'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Founders />
        <EventContainer>
          <Events title="Event 1" description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse
            debitis eaque ipsa velit inventore! Sint maxime illo, accusantium
            eveniet optio nihil culpa, numquam perspiciatis, quae ad autem hic
            similique animi. " />
          <Events title="Event 2" description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse
            debitis eaque ipsa velit inventore! Sint maxime illo, accusantium
            eveniet optio nihil culpa, numquam perspiciatis, quae ad autem hic
            similique animi. " />
          <Events title="Event 3" description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse
            debitis eaque ipsa velit inventore! Sint maxime illo, accusantium
            eveniet optio nihil culpa, numquam perspiciatis, quae ad autem hic
            similique animi. " />
        </EventContainer>
        <ImgList />
      </main>
      <Footer />
    </>
  )
}

export default App
