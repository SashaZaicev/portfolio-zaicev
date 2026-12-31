import React, {useState} from 'react'
import {getCases, Cover, CaseDialog} from './Cases'

const archive = [
    ['To-do list','to-do-list-zaicev'], ['Social network','social_network_zaicev'],
    ['Social network TS','social-network-ts'], ['Phone shop','react-phone-store','https://react-phone-store-zaicev.netlify.com/'],
    ['Photo portfolio','photo_web']
]
export default function Projects({ru}) {

    const [selected, setSelected] = useState(null)
    const cases = getCases(ru)
    return <section id="projects" className="wrap section">
        <h2>{ru ? 'Избранные проекты' : 'Selected work'}</h2>
        <div className="cards">{cases.map(item =>
            <article key={item.id} className="case">
                <Cover item={item} ru={ru}/>
                <div className="caption">
                    <small>{item.tech}</small>
                    <h3><button aria-haspopup="dialog" onClick={()=>setSelected(item.id)}>
                        {item.title}<span aria-hidden="true">{item.video ? '▶' : '↗'}</span>
                    </button></h3>
                    <p>{item.intro}</p>
                </div>
            </article>)}</div>
        {selected && <CaseDialog item={cases.find(item=>item.id===selected)} ru={ru} close={()=>setSelected(null)}/>}
        <details><summary>{ru ? 'Ранние проекты и код' : 'Earlier work and source code'}</summary>
            {archive.map(([name,repo,site])=><div className="links" key={repo}>
                <a href={site || 'https://sashazaicev.github.io/'+repo+'/'}>{name} ↗</a>
                <a href={'https://github.com/SashaZaicev/'+repo}>GitHub ↗</a>
            </div>)}
        </details>
    </section>
}
