import React from 'react'
import './essential.css'

function Essential() {
  return (
    <div className='essential-div'>
        <div className='left-div'>
            <div className='main'>
                <h1>ESSENTIAL RESOURCES</h1>
                <p>Maecenas felis felis, vulputate sit amet mauris et, semper aliquam 
                ligula. Integer efficitur tellus metus, sed feugiat leo posuere.</p>
            </div>

            <div className='one'>
                <div className='inside'>
                    <h2>First Year Students</h2>
                    <p>Integer efficitur tellus metus, sed feugiat leo posuere ac.
                    Morbi vitae tincidunt mi, et malesuada massa.</p>
                </div>
                
                <button>&gt;</button>
            </div>

            <div className='two'>
                <div className='inside'>
                    <h2>Tuition & Fees</h2>
                    <p>Integer efficitur tellus metus, sed feugiat leo posuere ac.
                    Morbi vitae tincidunt mi, et malesuada massa.</p>
                </div>

                <button>&gt;</button>
            </div>

            <div className='three'>
                <div className='inside'>
                    <h2>International Students</h2>
                    <p>Integer efficitur tellus metus, sed feugiat leo posuere ac.
                    Morbi vitae tincidunt mi, et malesuada massa.</p>
                </div>
                    
                <button>&gt;</button>
            </div>
        </div>

        <div className='right-div'>
            <img src="/images/woman.jpg" alt="woman" className='img' />
        </div>
    </div>
  )
}

export default Essential