import React from 'react'
import './programs.css'
import program_1 from '../../assets/image1.jpg'
import program_2 from '../../assets/image2.jpg'
import program_3 from '../../assets/image3.jpg'
import program_icon from '../../assets/graduates.png'

const programs = () => {
  return (
    <div className='programs'>
        <div className="program">
            <img src={program_1} alt="" />
            <div className="caption">
                <img src={program_icon} alt="" />
                <p>Graduation Degree</p>
            </div>
        </div>
        <div className="program">
            <img src={program_2} alt="" />
            <div className="caption">
                <img src={program_icon} alt="" />
                <p>Graduation Degree</p>
            </div>
        </div>
        <div className="program">
            <img src={program_3} alt="" />
            <div className="caption">
                <img src={program_icon} alt="" />
                <p>Graduation Degree</p>
            </div>
        </div>
      
    </div>
  )
}

export default programs
