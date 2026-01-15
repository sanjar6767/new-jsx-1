import React from 'react'
import "./footer.css"
import logo from "./logo.png"
import image from "./image.png";

function Footer() {
  return (
    <div className='footerend'>
      <div><img width={206} src={logo} alt="" /></div>
      <div><img width={170} src={image} alt="" /></div>
      <div><p>Copywright 2020 Bella Onojie.com</p></div>
    </div>
  )
}
import "./footer.css"

export default Footer
