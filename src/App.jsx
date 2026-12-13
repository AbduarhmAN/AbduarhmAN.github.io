import React from 'react'
import Portrait from './Portrait'
import { profile, projects, services } from './profile'

function Icon({ name }) {
  return <svg className="icon" aria-hidden="true"><use href={`icons.svg#${name}`} /></svg>
}

function Greeting() {
  return (
    <p className="greeting">
      <svg className="wave" viewBox="0 0 40 40" aria-hidden="true" stroke="var(--night)" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
        <path fill="var(--gold)" d="M10 26 3 16q-2-3 1-4 1.4-.6 3 1l7 8L6 9q-1.8-3 1-4.1Q9 4 10.4 6L19 18 13 6q-1.2-3 1.5-4 2-.7 3.3 1.7l6.5 12.2L21 8q-.8-2.8 1.5-3.4 2-.6 3.3 2.1L31 20l1-6q.6-2.7 3-2.3 2 .4 1.2 4.3L35 27c-.9 8.3-11 13.3-18 7Z"/>
        <path fill="none" d="M31 20q-6 .1-7 7M4 27q1 5 6 7m-7-1 3 3M30 3l2 4m5-1-2 2"/>
      </svg>
      <span>Hi, I’m Abdelrahman<span className="surname"> Maghrbi</span></span>
    </p>
  )
}

function Hero() {
  return (
    <section className="wrap intro" id="overview" aria-labelledby="headline">
      <div className="pitch">
        <Greeting />
        <h1 id="headline">I build software that<br /> saves <span>teams time<svg className="marker" viewBox="0 0 380 24" preserveAspectRatio="none" aria-hidden="true">
          <path pathLength="1" d="M5 18Q145-4 374 11Q217 8 104 20" />
        </svg></span>.</h1>
        <p className="promise">I’m a software engineer and founder of <a href="about.html#atmata">ATMATA</a> and <a href="about.html#nexill">Nexill</a>. I help businesses automate repetitive work with custom apps and AI.</p>
        <div className="actions">
          <a className="btn primary" href="#contact">Discuss a project <Icon name="arrow" /></a>
          <a className="btn" href="#featured">View my work <Icon name="down" /></a>
        </div>
        <div className="social">
          <a href={profile.linkedin} aria-label="LinkedIn"><Icon name="linkedin" /></a>
          <a href={profile.github} aria-label="GitHub"><Icon name="github" /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email Abdelrahman"><Icon name="mail" /></a>
          <a className="resume" href="resume.html">View resume <Icon name="arrow" /></a>
        </div>
      </div>
      <Portrait />
    </section>
  )
}

function Work() {
  return (
    <section id="featured" className="wrap block" aria-labelledby="work-title">
      <div className="heading">
        <h2 id="work-title"><Icon name="asterisk" />Selected work</h2>
        <a className="inline" href="projects.html">All projects <Icon name="right" /></a>
      </div>
      <div className="projects">
        {projects.map(({ id, name, category, image, summary, result, icon, status }) => (
          <a className={`work ${id}`} key={id} href={`projects.html#${id}`}>
            <div className="cover">
              {id === 'support' ? (
                <atmata-replies preview="" aria-hidden="true">
                  <img src={image} alt="" width="600" height="385" />
                </atmata-replies>
              ) : <img src={image} alt="" width="600" height="385" />}
            </div>
            <div className="category">{category}<span>{status || 'Live'}</span></div>
            <h3>{name} <Icon name="arrow" /></h3>
            <p>{summary}</p>
            <strong><Icon name={icon} />{result}</strong>
          </a>
        ))}
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="wrap block split" id="pillars" aria-labelledby="services-title">
      <div>
        <h2 id="services-title">How I can help</h2>
        <p>Tell me which task takes up too much of your team’s day. We can start there.</p>
        <a className="inline" href="#contact">Discuss a project <Icon name="arrow" /></a>
      </div>
      <div className="services">
        {services.map(({ title, description, project, link }, index) => (
          <details key={title} open={index === 0}>
            <summary>{title}</summary>
            <div>
              <p>{description}</p>
              <a href={`projects.html#${project}`}>{link} <Icon name="right" /></a>
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}

export default function App() {
  return <>
    <Hero />
    <Work />
    <Services />
  </>
}
