import React from 'react'
import './programs.css'

function Programs() {
  return (
    <div className='programs-Main-Div'>
        <div className='program-title'>
            <h1>PROGRAMS WE OFFER</h1>
            <p>Maecenas felis felis, vulputate sit amet 
            mauris et, semper aliquam ligula. Integer
            efficitur tellus metus, sed feugiat leo 
            posuere ac. Morbi vitae tincidunt mi, et
            malesuada massa.</p>
        </div>

        <div className='programs'>
          <div className='program-div1'>
              <img src="/images/blog1.jpg.webp" alt="blog1-Image" className='image' />
              <h2>Faculty Of Science</h2>
              <p>Integer efficitur tellus metus, sed feugiat leo posuere ac. 
              Morbi vitae tincidunt mi, et malesuada massa. Sed blandit 
              placerat elit sit amet condimentum.</p>
              <button>Learn More</button>
          </div>

          <div className='program-div1'>
              <img src="/images/blog2.jpg.webp" alt="blog2-Image" />
              <h2>Faculty Of Arts</h2>
              <p>Integer efficitur tellus metus, sed feugiat leo posuere ac. 
              Morbi vitae tincidunt mi, et malesuada massa. Sed blandit 
              placerat elit sit amet condimentum.</p>
              <button>Learn More</button>
          </div>
        </div>
    </div>
  )
}

export default Programs