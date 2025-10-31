import React from 'react';
import Card from '../Card/Card';
import './Project.css';
import ApnaDukan from './../../assets/ApnaDukan.png';
import Recipe from './../../assets/Recipe.png';
import Weather from './../../assets/WeatherForecast.png';
import Calculator from './../../assets/calculator.png';
import Profilee from './../../assets/ProfilePortfolio.jpeg';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
gsap.registerPlugin(ScrollTrigger);
function Project() {
  useGSAP(() => {
    gsap.from("#project", {
      y: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: "#project",
        scroll: "body",
        scrub: 2,
        start: "top 80%",
        end: "top 30%"
      }
    })
    gsap.from("#project1", {
      y: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: "#project1",
        scroll: "body",
        scrub: 2,
        start: "top 80%",
        end: "top 30%"
      }
    })
    gsap.from(".slider", {
      y: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: "#project",
        scroll: "body",
        scrub: 2,
        start: "top 50%",
        end: "top 30%"
      }
    })
  })
  return (
    <div id="projects">
      <h1 id="project">PROJECT WORKS</h1>
      <h2 id="project1">Here are some works, I had done as practice and creating user-friendly and visually appealing interfaces through wireframing, prototyping, and usability testing, while enhancing user experiences using modern design principles and tools.</h2>
      <div className="slider">
        <Card title="ApnaDukan-Ecommerce" image={ApnaDukan} />
        <Card title="RecipeSearch Web" image={Recipe} />
        <Card title="Weather-forecast" image={Weather} />
        <Card title="Calculator-Practice" image={Calculator} />
        <Card title="Profile-Portfolio" image={Profilee} />
      </div>
    </div>
  )
}

export default Project