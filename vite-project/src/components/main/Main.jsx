import React from 'react'
import footbig from "./bigfoot.jpg";
import phone from "./Group 53.png"
import phoneimg1 from "./phone1.png"
import "./main.css"
import Card from '../card/Card';

function Main() {
  return (
    <div>
      
      <main>
        <div className='footimg'>
            <h3>Foot App</h3>
            <h1 className='why'>Why stay hungry when you can order form Bella Onojie</h1>
            <p>Download the bella onoje’s food app now on</p>
            <button className='btn1'>play store</button>
            <button className='btn2'>app store</button>
        </div>

        <div className='phone'>
            <img className='phoneimg' src={phone} alt="" />
            <div className='polasa'></div>
        </div>

        <div>
            <div className='phonediv container'>
                <img width={502} src={phoneimg1} alt="" />
                <Card/>
                
            </div>
            <div className='phonediv container'>
              <Card/>
                <img width={502} src={phoneimg1} alt="" />
            </div>
            <div className='phonediv container'>
                <img width={502} src={phoneimg1} alt="" />
                <Card/>
                
            </div>
        </div>
        <div className='lastdiv'>
            <h1 className='why'>Download the app now.</h1>
            <p>Available on your favorite store. Start your premium experience now</p>
            <button className='btn1'>play store</button>
            <button className='btn2'>app store</button>
        </div>
      </main>
      
    </div>
  )
}

export default Main


