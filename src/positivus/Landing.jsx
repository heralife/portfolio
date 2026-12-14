import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from './Button'
import './tokens.css'
import './landing.css'

const img = name => `${import.meta.env.BASE_URL}positivus/${name}`

const NAV = [['about', 'About us'], ['services', 'Services'], ['cases', 'Use Cases'], ['team', 'Pricing'], ['contact', 'Blog']]
const BRANDS = ['Amazon', 'Dribbble', 'HubSpot', 'Notion', 'Netflix', 'Zoom']
const SERVICES = [
  { title: ['Search engine', 'optimization'], tone: 'grey', label: 'green' },
  { title: ['Pay-per-click', 'advertising'], tone: 'green', label: 'white' },
  { title: ['Social Media', 'Marketing'], tone: 'dark', label: 'white' },
  { title: ['Email', 'Marketing'], tone: 'grey', label: 'green' },
  { title: ['Content', 'Creation'], tone: 'green', label: 'white' },
  { title: ['Analytics and', 'Tracking'], tone: 'dark', label: 'green' },
]
const CASES = [
  'For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.',
  'For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.',
  'For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.',
]
const STEPS = ['Consultation', 'Research and Strategy Development', 'Implementation', 'Monitoring and Optimization', 'Reporting and Communication', 'Continual Improvement']
const STEP_TEXT = 'During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.'
const TEAM = [
  ['John Smith', 'CEO and Founder', '10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy'],
  ['Jane Doe', 'Director of Operations', '7+ years of experience in project management and team leadership. Strong organizational and communication skills'],
  ['Michael Brown', 'Senior SEO Specialist', '5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization'],
  ['Emily Johnson', 'PPC Manager', '3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis'],
  ['Brian Williams', 'Social Media Specialist', '4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement'],
  ['Sarah Kim', 'Content Creator', '2+ years of experience in writing and editing. Skilled in creating compelling, SEO-optimized content for various industries'],
]
const QUOTE = '"We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."'
const SLIDES = 5

const go = id => document.getElementById('pv-' + id)?.scrollIntoView({ behavior: 'smooth' })

function Heading({ id, title, children }) {
  return (
    <div className="pv-heading" id={'pv-' + id}>
      <h2><span className="pv-mark">{title}</span></h2>
      <p>{children}</p>
    </div>
  )
}

const Arrow = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
    <path d="M5 17L19 8M9 7h11v10" />
  </svg>
)

export default function Landing() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [slide, setSlide] = useState(1)
  const [kind, setKind] = useState('hi')
  const [sent, setSent] = useState(false)
  useEffect(() => { window.scrollTo(0, 0) }, [])

  const submit = e => { e.preventDefault(); setSent(true) }

  return (
    <div className="pv">
      <div className="pv-notice">
        <button type="button" onClick={() => navigate('/#works')}>← 포트폴리오로</button>
        <span>Figma Community ‘Positivus Landing Page Design’을 React로 구현한 연습 작업입니다.</span>
      </div>

      <div className="pv-wrap" id="pv-about">
        <header className="pv-nav">
          <img src={img('logo.svg')} alt="Positivus" />
          <nav aria-label="주 메뉴">
            {NAV.map(([id, label]) => <button type="button" key={label} onClick={() => go(id)}>{label}</button>)}
            <Button variant="secondary" onClick={() => go('contact')}>Request a quote</Button>
          </nav>
        </header>

        <section className="pv-hero">
          <div>
            <h1>Navigating the digital landscape for success</h1>
            <p>Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.</p>
            <Button variant="primary" onClick={() => go('contact')}>Book a consultation</Button>
          </div>
          <img src={img('hero.svg')} alt="" />
        </section>

        <ul className="pv-brands">
          {BRANDS.map((b, i) => <li key={b}><img src={img(`brand-${i}.svg`)} alt={b} /></li>)}
        </ul>

        <Heading id="services" title="Services">At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:</Heading>
        <div className="pv-services">
          {SERVICES.map((s, i) => (
            <article key={s.title[0]} className={`pv-box pv-service is-${s.tone}`}>
              <div>
                <h3>{s.title.map(t => <span key={t} className={`pv-mark is-${s.label}`}>{t}</span>)}</h3>
                <button type="button" className="pv-more" onClick={() => go('contact')} aria-label={`${s.title.join(' ')} 더 알아보기`}>
                  <span className="pv-more__icon"><Arrow /></span>Learn more
                </button>
              </div>
              <img src={img(`service-${i}.png`)} alt="" loading="lazy" />
            </article>
          ))}
        </div>

        <section className="pv-cta">
          <div>
            <h3>Let’s make things happen</h3>
            <p>Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.</p>
            <Button variant="primary" onClick={() => go('contact')}>Get your free proposal</Button>
          </div>
          <img src={img('cta.svg')} alt="" />
        </section>

        <Heading id="cases" title="Case Studies">Explore Real-Life Examples of Our Proven Digital Marketing Success through Our Case Studies</Heading>
        <div className="pv-cases">
          {CASES.map(text => (
            <article key={text}>
              <p>{text}</p>
              <button type="button" className="pv-link" onClick={() => go('contact')}>Learn more <Arrow /></button>
            </article>
          ))}
        </div>

        <Heading id="process" title="Our Working Process">Step-by-Step Guide to Achieving Your Business Goals</Heading>
        <div className="pv-steps">
          {STEPS.map((title, i) => {
            const open = step === i
            return (
              <div key={title} className={`pv-box pv-step ${open ? 'is-green' : 'is-grey'}`}>
                <h3>
                  <button type="button" aria-expanded={open} aria-controls={`pv-step-${i}`} onClick={() => setStep(open ? -1 : i)}>
                    <b>{String(i + 1).padStart(2, '0')}</b>
                    <span>{title}</span>
                    <i aria-hidden="true">{open ? '−' : '+'}</i>
                  </button>
                </h3>
                {/* 원본에는 첫 단계의 설명만 있어 같은 문장을 사용한다 */}
                <p id={`pv-step-${i}`} hidden={!open}>{STEP_TEXT}</p>
              </div>
            )
          })}
        </div>

        <Heading id="team" title="Team">Meet the skilled and experienced team behind our successful digital marketing strategies</Heading>
        <div className="pv-team">
          {TEAM.map(([name, role, bio], i) => (
            <article key={name} className="pv-box pv-person">
              <div className="pv-person__top">
                <img src={img(`person-${i}.png`)} alt="" loading="lazy" />
                <div><h3>{name}</h3><p>{role}</p></div>
              </div>
              <p className="pv-person__bio">{bio}</p>
            </article>
          ))}
        </div>
        <div className="pv-team__all"><Button variant="primary">See all team</Button></div>

        <Heading id="testimonials" title="Testimonials">Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital Marketing Services</Heading>
        <section className="pv-quotes" aria-roledescription="carousel" aria-label="고객 후기">
          <div className="pv-quotes__track" style={{ '--slide': slide }}>
            {Array.from({ length: SLIDES }, (_, i) => (
              <figure key={i} aria-hidden={i !== slide}>
                <blockquote>{QUOTE}</blockquote>
                <figcaption><b>John Smith</b>Marketing Director at XYZ Corp</figcaption>
              </figure>
            ))}
          </div>
          <div className="pv-quotes__nav">
            <button type="button" aria-label="이전 후기" disabled={slide === 0} onClick={() => setSlide(slide - 1)}>←</button>
            {Array.from({ length: SLIDES }, (_, i) => (
              <button type="button" key={i} className="pv-dot" aria-label={`${i + 1}번째 후기`} aria-current={i === slide} onClick={() => setSlide(i)}>✦</button>
            ))}
            <button type="button" aria-label="다음 후기" disabled={slide === SLIDES - 1} onClick={() => setSlide(slide + 1)}>→</button>
          </div>
        </section>

        <Heading id="contact" title="Contact Us">Connect with Us: Let&apos;s Discuss Your Digital Marketing Needs</Heading>
        <section className="pv-contact">
          <form onSubmit={submit}>
            <fieldset>
              <legend className="pv-sr">문의 종류</legend>
              {[['hi', 'Say Hi'], ['quote', 'Get a Quote']].map(([v, l]) => (
                <label key={v}><input type="radio" name="kind" value={v} checked={kind === v} onChange={() => setKind(v)} />{l}</label>
              ))}
            </fieldset>
            <label>Name<input name="name" placeholder="Name" autoComplete="name" /></label>
            <label>Email*<input name="email" type="email" placeholder="Email" autoComplete="email" required /></label>
            <label>Message*<textarea name="message" placeholder="Message" rows={5} required /></label>
            <Button variant="primary" type="submit">Send Message</Button>
            <p role="status">{sent ? '데모 화면이라 실제로 전송되지는 않습니다.' : ''}</p>
          </form>
          <img src={img('contact-art.svg')} alt="" />
        </section>

        <footer className="pv-footer">
          <div className="pv-footer__top">
            <strong>✦ Positivus</strong>
            <nav aria-label="하단 메뉴">
              {NAV.map(([id, label]) => <button type="button" key={label} onClick={() => go(id)}>{label}</button>)}
            </nav>
          </div>
          <div className="pv-footer__mid">
            <address>
              <span className="pv-mark">Contact us:</span>
              <p>Email: info@positivus.com</p>
              <p>Phone: 555-567-8901</p>
              <p>Address: 1234 Main St<br />Moonstone City, Stardust State 12345</p>
            </address>
            <form onSubmit={e => e.preventDefault()}>
              <input type="email" placeholder="Email" aria-label="뉴스레터 이메일" />
              <Button variant="tertiary" type="submit">Subscribe to news</Button>
            </form>
          </div>
          <p className="pv-footer__copy">© 2023 Positivus. All Rights Reserved.</p>
        </footer>
      </div>
    </div>
  )
}
