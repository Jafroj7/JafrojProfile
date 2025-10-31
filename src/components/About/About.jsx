import React from 'react'
import './About.css';
import Card from '../Card/Card';
import Image2 from './../../assets/image2.png';
import Image3 from './../../assets/image3.png';
import Image4 from './../../assets/image4.png';
import Image5 from './../../assets/image5.png';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
gsap.registerPlugin(ScrollTrigger)
function About() {
  useGSAP(() => {
    gsap.from(".circle", {
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".circle",
        scroll: "body",
        scrub: 2,
        start: "top 60%",
        end: "top 30%"
      }
    })
    gsap.from(".line", {
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".line",
        scroll: "body",
        scrub: 2,
        start: "top 60%",
        end: "top 30%"
      }
    })
    gsap.from(".aboutdes h1", {
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".aboutdes h1",
        scroll: "body",
        scrub: 2,
        start: "top 60%",
        end: "top 30%"
      }
    })
    gsap.from(".aboutdes li", {
      y: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".aboutdes li",
        scroll: "body",
        scrub: 2,
        start: "top 60%",
        end: "top 30%"
      }
    })
    gsap.from(".rightabout", {
      x: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".rightabout",
        scroll: "body",
        scrub: 2,
        start: "top 60%",
        end: "top 30%"
      }
    })


  })
  return (
    <div id="about">
      <div className="leftabout">
        <div className="circle-line">
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
        </div>
        <div className="aboutdes">
          <div className="personaldetail">
            <h1>Personal Details</h1>
            <ul>
              <li>
                <span>Name</span>: Jafroj Ahamed
              </li>
              <li>
                <span>Age</span>: 23 Years
              </li>
              <li>
                <span>Gender</span>: Male
              </li>
              <li>
                <span>Address</span>: Birgunj,Nepal
              </li>
            </ul>
          </div>
          <div className="Education">
            <h1>Education</h1>
            <ul>
              <li>
                <span>Schooling</span>: Manakamana Sec. School
              </li>
              <li>
                <span>CGPA|Grade|Board</span>: 3.55/4|X|NEB
              </li>
              <li>
                <span>Higher School</span>: National Infotech College
              </li>
              <li>
                <span>CGPA|Grade|Board</span>: 3.17/4|XII|NEB
              </li>
              <li>
                <span>University</span>: Jain University
              </li>
              <li>
                <span>CGPA|Degree|Branch</span>: 8.2/10|B-Tech|CSE
              </li>
            </ul>
          </div>
          <div className="Skills">
            <h1>Skills</h1>
            <ul>
              <li>
                Html/Css/Javascript
              </li>
              <li>
                React.js
              </li>
              <li>
                SQL
              </li>
              <li>
                Python
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="rightabout">
        <Card title="HTML/CSS/JAVASCRIPT" image={Image2} />
        <Card title="REACT.JS" image={Image3} />
        <Card title="SQL" image={Image4} />
        <Card title="PYTHON" image={Image5} />
      </div>
    </div>
  )
}

export default About