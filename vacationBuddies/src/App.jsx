import React, { useEffect } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './App.css'
import Header from './Components/Header'
import Slider from './Components/Slider'
import OffersSlider from './Components/OffersSlider'
import Giftcard from './Components/Giftcard'
import SmallSliderSection from './Components/SmallSliderSection'
import GiftCard2 from './Components/GiftCard2'
import WorkSection from './Components/WorkSection'
import QuestionSection from './Components/QuestionSection'
import Footer from './Components/Footer'
import 'aos/dist/aos.css'
import Aos from 'aos'

function App() {

useEffect(()=>{
    Aos.init(
      {
        offset:130,
        duration:1000,
        once:false,
      }
    )
    Aos.refresh();
  },[])

  return (
    <>
      <Header/>
      <Slider/>
      <OffersSlider/>
      <Giftcard/>
      <SmallSliderSection/>
      <GiftCard2/>
      <WorkSection/>
      <QuestionSection/>
      <Footer/>
    </>
  )
}

export default App
