import React from 'react'
import './Hero.css'
import dark_arrow from '../../assets/right-arrow.png'

const Hero = () => {
  return (
    <div className='hero container'>
        <div className="hero_text">
            <h1>We  Ensure better education for the better world</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis recusandae saepe 
                laudantium eaque ipsa voluptatibus! Hic inventore aspernatur laboriosam nobis doloremque
                 molestiae neque eligendi, quidem sunt voluptas soluta sequi omnis!
            </p>
            <button className='btn'>Explore more <img src={dark_arrow} alt="" /></button>
        </div>
      
    </div>
  )
}

export default Hero
