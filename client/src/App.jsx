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
          <Events title="Garba" description={`, is a lively and colorful folk dance from the Indian state of Gujarat, traditionally performed during the festival of Navratri. Danced in circles with rhythmic clapping, twirling, and graceful steps, Garba celebrates community, joy, and devotion. Accompanied by vibrant music and traditional attire, it’s a dance that welcomes everyone to join in the energy and spirit of togetherness.
`} />
          <Events title="Diwali" description=", also known as the Festival of Lights, is one of the most celebrated holidays in India and around the world. It symbolizes the triumph of light over darkness and good over evil. Families and friends come together to light lamps, share sweets, enjoy festive meals, and watch dazzling fireworks. With its warmth, joy, and togetherness, Diwali is a celebration that welcomes everyone to join in the spirit of hope and renewal.

 " />
          <Events title="Holi" description=", the Festival of Colors, is a joyful celebration of spring, love, and new beginnings. Known for its bursts of vibrant colors, lively music, and playful spirit, Holi brings people together to dance, laugh, and share in the joy of community. With traditions of throwing colored powder, enjoying festive foods, and spreading happiness, Holi is a beautiful reminder of unity, renewal, and the triumph of positivity.
            similique animi. " />
        </EventContainer>
        <ImgList />
      </main>
      <Footer />
    </>
  )
}

export default App
