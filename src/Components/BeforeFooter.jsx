import React from 'react'
import './beforefooter.css'

function BeforeFooter() {
  return (
    <div>
        <div className='top-stories'>
            <h1>TOP STORIES</h1>
            <button>More Stories</button>
        </div>

        <div className='testimonials'>
            <div className='test-one'>
                <img src="/images/class-img1.jpg.webp" alt="image1" />
                <p>Linguistics alumna says recognizing Indigenous Languages Day
                is crucial to our histories</p>
            </div>

            <div className='test-two'>
                <img src="/images/class-img2.jpg.webp" alt="image2" />
                <p>Linguistics alumna says recognizing Indigenous Languages Day
                is crucial to our histories</p>
            </div>

            <div className='test-three'>
                <img src="/images/class-img3.jpg.webp" alt="image3" />
                <p>Linguistics alumna says recognizing Indigenous Languages Day 
                is crucial to our histories</p>
            </div>
        </div>

        <hr />

        <div className='patners'>
            <h1>OUR PARTNERS</h1>
            <p>Maecenas felis felis, vulputate sit amet mauris et, semper aliquam
            ligula. Integer efficitur tellus metus, sed feugiat leo posuere.</p>
        </div>

        <div className='testimonial-div'>
            <img src="/images/testimonia.jpg" alt="testimonial-image" className='testimonial-image'/>
            <h2>TRUSTED BY OVER 6000+ STUDENTS</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas 
            felis felis, vulputate sit amet mauris et, semper aliquam ligula. 
            Integer efficitur tellus metus, sed feugiat leo posuere ac. Morbi 
            vitae tincidunt malesuada massa.</p>

            <p>Maecenas felis felis, vulputate sit amet mauris et, semper aliquam 
            ligula. Integer efficitur tellus metus, sed feugiat leo posuere ac. 
            Morbi vitae tincidunt mi, et malesuada massa.</p>

            <button>Join Now</button>
        </div>
    </div>
  )
}

export default BeforeFooter