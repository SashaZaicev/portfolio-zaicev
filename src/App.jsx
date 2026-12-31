import React, {useEffect, useState} from 'react'
import Contacts from './Contacts'
import Projects from './Projects'
import './App.css'

const github = 'https://github.com/SashaZaicev'
const linkedin = 'https://www.linkedin.com/in/aleksandr-zaitsev/'
const sections = ['main', 'projects', 'skills', 'contacts']
function skills(t) { return [
    [t('Frontend','Фронтенд'), 'React, Next.js, TypeScript, JavaScript, HTML, CSS'],
    [t('Web Performance','Скорость сайтов'), 'Core Web Vitals, Lighthouse, PageSpeed Insights'],
    [t('Technical SEO','Техническое SEO'), t('Structured data, canonical URLs, robots, metadata','Микроразметка, канонические URL, robots, метаданные')],
    [t('Mobile & tools','Приложения и инструменты'), 'React Native, Chrome Extensions, Vite, Vitest']
] }

export default function App({ru = false}) {
    const [light, setLight] = useState(false)
    const [clicks, setClicks] = useState(0)
    const [active, setActive] = useState('main')
    const t = (en, russian) => ru ? russian : en
    const cv = import.meta.env.BASE_URL + 'cv-' + t('EN', 'RU') + '.pdf'
    const names = ru ? ['Главная', 'Проекты', 'Навыки', 'Контакты'] : ['Home', 'Work', 'Skills', 'Contact']
    useEffect(() => {
        try {
            setLight(sessionStorage.getItem('portfolio-theme') === 'light')
        } catch { /* Storage may be disabled. */ }
    }, [])
    function toggleTheme() {
        setLight(!light)
        try {
            sessionStorage.setItem('portfolio-theme', light ? 'dark' : 'light')
        } catch { /* Keep the current page usable without storage. */ }
    }
    useEffect(() => {
        function update() {
            const visible = sections.filter(id => document.getElementById(id).getBoundingClientRect().top <= 150)
            const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
            setActive(bottom ? 'contacts' : visible.pop() || 'main')
        }
        update()
        window.addEventListener('scroll', update, {passive: true})
        return () => window.removeEventListener('scroll', update)
    }, [])
    return <div className={light ? 'site day' : 'site'}>
        <header><div className="wrap bar">
            <a className="brand" href="#main"><span>&lt;/&gt;</span> {t('Aliaksandr Zaitsau','Александр Зайцев')}</a>
            <nav aria-label={t('Navigation','Навигация')}>{sections.map((id,i)=>
                <a key={id} href={'#'+id} aria-current={active === id ? 'location' : undefined}>{names[i]}</a>)}</nav>
            <div className="tools">
                <a className="language" href={import.meta.env.BASE_URL + t('ru/', '')}
                    hrefLang={t('ru','en')} aria-label={t('Switch to Russian','Переключить на английский')}
                    onClick={e=>{ e.currentTarget.hash = window.location.hash }}>{t('RU','EN')}</a>
                <button onClick={toggleTheme} aria-label={t('Switch theme','Сменить тему')} aria-pressed={light}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
                        {light ? <path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/> : <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/></>}
                    </svg>
                </button>
                <a className="cv" href={cv} download>{t('Download CV','Резюме')} <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg></a>
            </div>
        </div></header>
        <main>
            <section id="main" className="hero"><div className="wrap intro">
                <div className="bio">
                    <div className="availability"><i/>{t('Open to remote work','Открыт к удалённой работе')}</div>
                    <h1>{t('Frontend','Фронтенд‑')} <span>{t('Developer','разработчик')}<em>.</em></span></h1>
                    <div className="stack">React <i/> Next.js <i/> TypeScript</div>
                    <p>{t('I build web interfaces, make slow pages faster and develop tools for technical SEO.',
                        'Создаю интерфейсы, ускоряю загрузку сайтов и разрабатываю инструменты для технического SEO.')}</p>
                    <div className="actions">
                        <a className="primary" href="#projects">{t('Explore projects','К проектам')} <span>↓</span></a>
                        <a className="secondary" href={github}>
                            <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                                <path d="M12 .5a11.8 11.8 0 0 0-3.74 23c.6.1.82-.25.82-.57v-2.2c-3.34.73-4.04-1.42-4.04-1.42-.55-1.4-1.34-1.77-1.34-1.77-1.1-.75.08-.74.08-.74 1.21.08 1.85 1.24 1.85 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.48-1.33-5.48-5.9 0-1.31.47-2.39 1.24-3.23-.13-.3-.54-1.53.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.88.12 3.18.77.84 1.23 1.92 1.23 3.23 0 4.58-2.81 5.59-5.49 5.89.43.37.82 1.1.82 2.22v3.29c0 .32.22.68.83.57A11.8 11.8 0 0 0 12 .5Z"/>
                            </svg>GitHub</a>
                    </div>
                </div>
                <button className="art" aria-label={t('Click three times for a surprise','Нажми три раза для сюрприза')} onClick={()=>setClicks((clicks+1)%4)}>
                    <span className={'symbol s'+clicks}/>
                    {clicks===3 && <strong role="status">{t('You found my Easter egg!','Ты нашёл пасхалку!')} 🍪</strong>}
                </button>
            </div></section>
            <div className="wrap facts">
                <div><b>60+</b>{t('web projects at ARIOL','веб-проектов в ARIOL')}</div>
                <div><b>{t('7.1 → 1.4 s','7,1 → 1,4 с')}</b>{t('Skala Center · mobile LCP','Skala Center · LCP на мобильных')}</div>
                <div><b>Checkup</b>{t('my SEO extension for Chrome','моё SEO-расширение для Chrome')}</div>
            </div>
            <Projects ru={ru}/>
            <section id="skills" className="wrap section"><h2>{names[2]}</h2>
                {skills(t).map(([name,detail])=><div className="skill" key={name}><b>{name}</b><span>{detail}</span></div>)}
            </section>
            <section id="contacts" className="wrap section">
                <h2>{t('Let’s work together','Давайте работать вместе')}</h2>
                <div className="actions"><a className="primary" href={linkedin}>LinkedIn ↗</a>
                    <a className="secondary" href="https://t.me/SashaZaitsau">Telegram ↗</a>
                    <a href={cv} target="_blank" rel="noreferrer">{t('View CV','Открыть резюме')} ↗</a></div>
                <Contacts ru={ru}/>
                <details><summary>{t('Other social profiles','Другие соцсети')}</summary>
                    <div className="actions">
                        <a href="https://www.facebook.com/profile.php?id=100005987055173&ref=bookmarks">Facebook ↗</a>
                        <a href="https://www.instagram.com/wildbunnyboy/">Instagram ↗</a>
                        <a href="https://vk.com/id53738228">VK ↗</a>
                    </div>
                </details>
            </section>
        </main>
        <footer className="wrap"><span>© {t('Aliaksandr Zaitsau','Александр Зайцев')}</span><a href="#main">{t('Back to top','Наверх')} ↑</a></footer>
    </div>
}
