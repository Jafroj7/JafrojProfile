import React from 'react'
import './Home.css';
import Profile from './../../assets/image1.png';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

function Home() {
  useGSAP(() => {
    let tl1 = gsap.timeline();
    tl1.from(".line1", {
      y: 80,
      duration: 1,
      opacity: 0
    })
    tl1.from(".line2", {
      y: 80,
      duration: 1,
      opacity: 0
    })
    tl1.from(".line3", {
      y: 80,
      duration: 1,
      opacity: 0
    })
    gsap.from(".righthome img", {
      x: 200,
      duration: 1,
      opacity: 0
    })
  })
  return (
    <div id="home">
      <div className="lefthome">
        <div className="homedesc">
          <div className="line1">I am</div>
          <div className="line2">Jafroj Ahamed</div>
          <div className="line3">
            I am a fresher web developer and have skill in creating  dynamic web and user friendly websites.
          </div>
          <button onClick={() => {
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
          }}>Hire Me!</button>
        </div>
      </div>
      <div className="righthome">
        <img src={Profile} alt="" />
      </div>
    </div>
  )
}

export default Home