import { mkdir, readFile, writeFile } from 'node:fs/promises'
import React from 'react'
import ReactDOMServer from 'react-dom/server.js'
import { createServer } from 'vite'

const { homepage } = JSON.parse(await readFile('package.json', 'utf8'))
const template = await readFile('build/index.html', 'utf8')
const locales = [
    {
        lang: 'en', path: '', name: 'Aliaksandr Zaitsau', job: 'Frontend Developer',
        description: 'Explore six projects by Aliaksandr Zaitsau, including a Chrome SEO extension, web performance improvements and a React Native migration.'
    },
    {
        lang: 'ru', path: 'ru/', name: 'Александр Зайцев', job: 'Фронтенд-разработчик',
        description: 'Шесть проектов Александра Зайцева. SEO-расширение для Chrome, ускорение сайтов, разработка на React и Next.js и обновление приложения на React Native.'
    }
]

function metadata({ lang, path, name, job, description }) {
    const url = homepage + path
    const title = name + ' | ' + job
    const image = homepage + 'portfolio.png'
    const person = {
        '@context': 'https://schema.org', '@type': 'Person', '@id': homepage + '#person',
        name, jobTitle: job, url: homepage,
        sameAs: ['https://github.com/SashaZaicev', 'https://www.linkedin.com/in/aleksandr-zaitsev/']
    }
    const og = {
        type: 'website', title, description, url, image,
        'image:width': '1280', 'image:height': '640', 'image:alt': title,
        locale: lang === 'ru' ? 'ru_RU' : 'en_US',
        'locale:alternate': lang === 'ru' ? 'en_US' : 'ru_RU'
    }
    const twitter = { card: 'summary_large_image', title, description, image, 'image:alt': title }
    return [
        '<title>' + title + '</title>',
        '<meta name="description" content="' + description + '">',
        '<link rel="canonical" href="' + url + '">',
        ...locales.map(l => '<link rel="alternate" hreflang="' + l.lang + '" href="' + homepage + l.path + '">'),
        '<link rel="alternate" hreflang="x-default" href="' + homepage + '">',
        ...Object.entries(og).map(([k,v]) => '<meta property="og:' + k + '" content="' + v + '">'),
        ...Object.entries(twitter).map(([k,v]) => '<meta name="twitter:' + k + '" content="' + v + '">'),
        '<script type="application/ld+json">' + JSON.stringify(person) + '</script>'
    ].join('\n    ')
}

// Load the same JSX as the client without starting an HTTP listener.
const server = await createServer({
    configFile: false, mode: 'production', base: new URL(homepage).pathname,
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true }
})
try {
    const { default: App } = await server.ssrLoadModule('/src/App.jsx')
    for (const locale of locales) {
        const content = ReactDOMServer.renderToString(React.createElement(App, { ru: locale.lang === 'ru' }))
        const html = template.replace('lang="en"', 'lang="' + locale.lang + '"')
            .replace(/<title>.*?<\/title>/, () => metadata(locale))
            .replace('<div id="root"></div>', () => '<div id="root">' + content + '</div>')
        if (!html.includes('<h1>') || !html.includes('rel="canonical"')) throw Error('Missing prerendered content')
        const dir = 'build/' + locale.path
        await mkdir(dir, { recursive: true })
        await writeFile(dir + 'index.html', html)
    }
    const urls = locales.map(l => '<url><loc>' + homepage + l.path + '</loc></url>')
    await writeFile('build/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n' +
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.join('') + '</urlset>\n')
} finally {
    await server.close()
}
