import React from 'react'
import hero_img from '../../assets/hero.png'
import './Hero.css'

const Hero = () => {
  return (
    <div>
      <div className='hero_container'>
        <div className='hero_content'></div>
        <h1>CLASSY FASHION</h1>
        <img src={hero_img} alt='' className='hero_img'/>
      </div>
    </div>
  )
}

export default Hero