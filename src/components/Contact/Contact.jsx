import React from 'react'
import './Contact.css'
import Contact1 from './../../assets/contact.jpg';
import face from './../../assets/facebook.png';
import insta from './../../assets/insta.png';
import Xicon from './../../assets/x.png';
import linked from './../../assets/linkedIn.png';
import Footer from '../Footer/Footer';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
gsap.registerPlugin(ScrollTrigger)

function Contact() {
  useGSAP(() => {
    gsap.from(".leftcontact img", {
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".leftcontact img",
        scroll: "body",
        scrub: 2,
        start: "top 90%",
        end: "top 50%"
      }
    })
    gsap.from("form", {
      x: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: "form",
        scroll: "body",
        scrub: 2,
        start: "top 90%",
        end: "top 50%"
      }
    })
  })
  const linkked = "https://www.linkedin.com/in/jafroj-ahamed-mansuri-4968a3223/";
  const facebook = "https://www.facebook.com/jafroj.ahamad";
  const twitter = "https://x.com/JafrojAhamad";
  const instgm = "https://www.instagram.com/ahamed_zafroz/";
  return (
    <div>
      <div id="contact">
        <div className="leftcontact">
          <img src={Contact1} alt="" />
        </div>
        <div className="rightcontact">
          <form action="https://formspree.io/f/mblpaybo" method='POST'>
            <span > Please fill out the form below to contact me!</span>
            <input name='Username' type="text" placeholder='Your Name' />
            <input name='Email' type="text" placeholder='Your Email' />
            <textarea name='message' id='textarea' rows={5} placeholder='Your Message'></textarea>
            <input type='submit' id='btn' value="Submit" />
            <div className='SocialMedia'>
              <a href={linkked} target="_blank" rel="noopener noreferrer"><img src={linked} alt="" className='social' /></a>
              <a href={twitter} target="_blank" rel="X"><img src={Xicon} alt="" className='social' /></a>
              <a href={facebook} target="_blank" rel="facebook"><img src={face} alt="" className='social' /></a>
              <a href={instgm} target="_blank" rel="instagram"> <img src={insta} alt="" className='social' /></a>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Contact