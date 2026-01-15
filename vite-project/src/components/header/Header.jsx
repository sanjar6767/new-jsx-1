import React from 'react'
import logo from "../header/logo.png"
import "./header.css"

function Header() {
  return (
    <div>
      
      <header>
        <div className='headerdiv container'>
            <div><img width={206} src={logo} alt="" /></div>
        <div className='atexts'>
            <a className='atext' href="">Home</a>
            <a className='atext' href="">Product</a>
            <a className='atext' href="">Faq</a>
            <a className='atext' href="">Contact</a>
        </div>
        </div>
      </header>

    </div>
  )
}

export default Header


