import React from 'react'
import { profile, projects, services } from './profile'

function Icon({ name }) {
  return <svg className="icon" aria-hidden="true"><use href={`icons.svg#${name}`} /></svg>
}

function Hero() {
  const [role, promise] = profile.headline.split(' | ')
  const [engineering, founder] = role.split(' & ')
  return (
    <section className="wrap intro" id="overview">
      <div className="pitch">
        <p className="eyebrow">{profile.name}</p>
        <h1>{engineering}<br /><span className="amp">&amp;</span> {founder}<span className="sr"> | </span>
          <span className="promise">{promise}</span>
        </h1>
        <div className="actions">
          <a className="btn primary" href="#featured">Explore projects <Icon name="down" /></a>
          <a className="btn" href="#contact">Get in touch <Icon name="arrow" /></a>
        </div>
        <div className="social">
          <a href={profile.github} aria-label="GitHub"><Icon name="github" /></a>
          <a href={profile.linkedin} aria-label="LinkedIn"><Icon name="linkedin" /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><Icon name="mail" /></a>
          <span>Founder of {profile.ventures.join(' & ')}</span>
        </div>
      </div>
      <figure className="portrait">
        <img src="hero-portrait.webp" alt={profile.name} width="1024" height="1536" />
        <figcaption><Icon name="pin" />{profile.location}</figcaption>
        <img className="seal" alt="" src="seal.svg" />
      </figure>
    </section>
  )
}

function Work() {
  return (
    <section id="featured" className="wrap block">
      <div className="heading">
        <h2>Selected work</h2>
        <a className="inline" href="projects.html">All projects <Icon name="right" /></a>
      </div>
      <div className="cards">
        {projects.map(({ id, name, label, status, summary, screenshot }) => (
          <a className="work" key={id} href={`projects.html#${id}`}>
            <img className={screenshot ? "product-shot" : undefined} src={screenshot || `${id}.svg`} alt="" width="600" height="385" />
            <div className="meta">{label} · {status}</div>
            <h3>{name} <Icon name="arrow" /></h3>
            <p>{summary}</p>
          </a>
        ))}
      </div>
    </section>
  )
}

export default function App() {
  return <>
    <Hero />
    <Work />
    <section className="wrap block split" id="pillars">
      <div><p className="eyebrow">Services</p><h2>How I can help</h2></div>
      <div>{services.map(([title, text]) => (
        <details key={title}><summary>{title}</summary><p>{text}</p></details>
      ))}</div>
    </section>
  </>
}
