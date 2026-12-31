import React, {useEffect, useRef} from 'react'
export function getCases(ru) {
    const t = (en, russian) => ru ? russian : en
    return [
        {
            id: 'check', title: 'Checkup', tech: 'Chrome Extension · Technical SEO',
            url: 'https://chromewebstore.google.com/detail/checkup-%E2%80%94-seo-page-check/ccbjifkjndoceimingbdhloekbhfcgfe',
            link: 'Chrome Web Store', file: 'Checkup-Demo', images: [ru ? 'ui-ru' : 'ui-en'],
            intro: t('An SEO extension that highlights the exact element behind a warning.',
                'Расширение для SEO-проверок, которое подсвечивает проблемный элемент на странице.'),
            detail: t('When several images are missing alt text, a list of warnings only gets you so far. I built a “Show on page” action so a teammate can see which banner needs a description.',
                'Если у нескольких картинок нет alt, по списку ошибок сложно найти нужный баннер. Я добавил кнопку «Показать на странице». Она выделяет картинку прямо на сайте.'),
            result: t('Checkup runs locally in Chrome. I added English and Russian interfaces and exports to CSV for reviews and JSON for scripts.',
                'Проверка работает локально в Chrome. Сделал интерфейс на двух языках и экспорт в CSV для команды и JSON для скриптов.')
        },
        {
            id: 'skala', title: 'Skala Center', tech: 'Laravel · Web Performance',
            url: 'https://www.skala-center.by/', file: 'Skala',
            intro: t('I cut mobile LCP from 7.1 to 1.4 seconds by changing how the homepage loads.',
                'Сократил LCP главной страницы на мобильных с 7,1 до 1,4 секунды.'),
            detail: t('The first banner was competing with content further down the page. I prioritized that image, reserved space for it and deferred the map until the visitor scrolls near it.',
                'Карта внизу страницы загружалась одновременно с первым баннером. Я повысил приоритет баннера, зарезервировал под него место и отложил загрузку карты до приближения к ней.'),
            result: t('Filament now generates responsive AVIF and WebP images from one upload. The homepage score rose from 62 to 100 in mobile PageSpeed Insights tests, comparing the median of three runs before and after.',
                'Теперь Filament делает несколько размеров AVIF и WebP из одного файла. Оценка главной в мобильном PageSpeed Insights выросла с 62 до 100. Сравнил медианы трёх лабораторных замеров до и после.')
        },
        {
            id: 'korona', title: 'Korona.by', tech: 'Next.js · React',
            url: 'https://korona.by/', file: 'Korona', images: ['kor10', 'kor11'],
            intro: t('Reusable cards for a retail redesign, from five products per row to two.',
                'Карточки товаров для редизайна торговой сети. Пять в ряд на десктопе, две на телефоне.'),
            detail: t('On the ARIOL team, I adapted layouts for the promotions and news pages. One headline could take two lines and the next four, so the cards had to work with real copy.',
                'В команде ARIOL адаптировал макеты для страниц акций и новостей. Один заголовок занимал две строки, соседний — четыре. Важно было сохранить выравнивание в ряду.'),
            result: t('I split the layout into reusable parts. The card positions the image and text. The grid sets the columns and gaps, so teammates can reuse a card on different pages.',
                'Разделил вёрстку на компоненты. Карточка отвечает за картинку и текст, а сетка задаёт колонки и отступы. Так коллеги могут использовать карточку в разных разделах сайта.')
        },
        {
            id: 'auto', title: 'VeronAuto', tech: 'Flexbe · UX · Web Performance',
            url: 'https://veronauto.ru/', file: 'VeronAuto', images: ['1366'],
            intro: t('An interactive repair form lets drivers point to damage without knowing the part name.',
                'Клиенты сервиса отмечают повреждения на схеме машины, даже если не знают названий деталей.'),
            detail: t('I redesigned the site and built a diagram where you can select both doors, mark a dent on one and a scratch on the other. Drivers with photos can skip the diagram.',
                'Сделал редизайн сайта и схему для оценки ремонта. Можно выбрать обе двери, на одной отметить вмятину, на другой — царапину. Если есть фото, схему можно пропустить.'),
            result: t('I also fixed layout shifts on service pages. Across 15 pages at three widths, 23 of 45 lab runs exceeded 0.1 CLS before the fixes. Afterward, none did.',
                'Также устранил сдвиги вёрстки. Проверил 15 страниц услуг на трёх ширинах. До правок CLS превышал 0,1 в 23 из 45 лабораторных тестов, после — ни в одном.')
        },
        {
            id: 'tv', title: 'COSMOS TV', tech: 'React Native · Android',
            url: 'https://cosmos-telecom.by/', file: 'COSMOS-TV', images: ['cos0', 'cos1', 'cos2'],
            intro: t('I migrated a live Android subscriber app to React Native 0.77.3.',
                'Перевёл действующее Android-приложение для абонентов на React Native 0.77.3.'),
            detail: t('The Android build broke when dependencies changed together. I upgraded libraries in stages to isolate version conflicts and get the app building again.',
                'При одновременном обновлении библиотек перестала проходить сборка Android. Я обновлял зависимости поэтапно, чтобы найти конфликты версий и восстановить сборку.'),
            result: t('I manually checked balance, subscription and address change flows before the release on Google Play. Screenshots from the official store listing.',
                'Перед выпуском в Google Play вручную проверил баланс, управление подписками и смену адреса. Скриншоты взяты из официальной карточки приложения.')
        },
        {
            id: 'eggs', title: t('Hidden interactions', 'Пасхалки на сайтах'), tech: 'JavaScript · CSS',
            video: true, file: 'Easter-Eggs', images: ['outl-after'],
            intro: t('Five small surprises I built for Outleto, VeronAuto and Mcoffee.',
                'Пять маленьких сюрпризов, которые я сделал для Outleto, VeronAuto и Mcoffee.'),
            detail: t('Click the zero on Outleto’s 404 page five times. A shopping bag appears with its own 404 sign. On VeronAuto you can eat a cookie, flash the hazard lights or drive away with a Christmas tree.',
                'Пять кликов по нулю на странице 404 Outleto вызывают пакет с собственной табличкой 404. На VeronAuto можно съесть печенье, включить аварийку или уехать с ёлкой.'),
            result: t('Three clicks on the Mcoffee ornament reveal a holiday collection. Each surprise is optional. Eating the cookie never changes your cookie consent.',
                'Три клика по шару на Mcoffee открывают праздничную коллекцию. Все пасхалки можно пропустить. Съеденное печенье никак не влияет на согласие на обработку данных.')
        }
    ]
}

const dimensions = {
    'ui-en': [1280, 1200], 'ui-ru': [1280, 1200], kor10: [1360, 854], kor11: [390, 820],
    cos0: [1080, 2340], cos1: [1080, 2338], cos2: [1080, 2340],
    '1366': [1366, 820], 'outl-after': [1366, 768]
}

function Screenshot({name, expanded}) {
    const [width, height] = dimensions[name]
    const narrow = name.startsWith('cos') || name === 'kor11'
    const widths = narrow ? [128, 192, 256, 384] : [320, 480, 640, 960]
    const path = width => import.meta.env.BASE_URL + 'screens/' + name + '-' + width + '.webp'
    // Browsers supporting auto use the actual card width for lazy images.
    const sizes = expanded
        ? (narrow ? '(max-width: 540px) 28vw, 148px' : '(max-width: 540px) 78vw, 420px')
        : (narrow ? 'auto, (max-width: 620px) 26vw, 132px'
            : 'auto, (max-width: 620px) 88vw, (max-width: 1060px) 44vw, 380px')
    return <img alt="" width={width} height={height} loading={expanded ? 'eager' : 'lazy'} decoding="async"
        sizes={sizes} srcSet={widths.map(w => path(w) + ' ' + w + 'w').join(', ')}
        src={path(widths[1])}/>
}

export function Cover({item, ru, expanded = false}) {
    return <span className={'cover '+item.id} aria-hidden="true">
        {item.images ? item.images.map(name => <Screenshot key={name} name={name} expanded={expanded}/>) :
            <span className="scores">
                <span>PageSpeed Insights</span>
                <span><b>62</b> → <b>100</b></span>
                <span>{ru ? 'Мобильные устройства' : 'Mobile performance'}</span>
            </span>}
        {item.video && <span className="play">▶</span>}
    </span>
}

export function CaseDialog({item, ru, close}) {
    const ref = useRef(null)
    const t = (en, russian) => ru ? russian : en
    const media = import.meta.env.BASE_URL+'cases/'+item.file+'-'+t('EN','RU')+(item.video ? '.mp4' : '.pdf')
    useEffect(() => {
        ref.current.showModal()
    }, [])
    return <dialog ref={ref} aria-labelledby="case-name" onClose={close}
        onClick={e=>{if(e.target===ref.current) ref.current.close()}}>
        <div className="close-wrap">
            <button type="button" className="close" aria-label={t('Close','Закрыть')} onClick={()=>ref.current.close()}>×</button>
        </div>
        <div className="reader">
            {item.video ? <video src={media} controls playsInline preload="metadata" aria-label={item.title}/> :
                <Cover item={item} ru={ru} expanded/>}
            <div className="story">
                <small>{item.tech}</small>
                <h2 id="case-name">{item.title}</h2>
                <p>{item.detail}</p><p>{item.result}</p>
                <div className="actions">
                    {item.url && <a className="primary" href={item.url} target="_blank" rel="noreferrer">
                        {item.link || t('Visit site','На сайт')} ↗</a>}
                    <a className="secondary" href={media} target="_blank" rel="noreferrer">
                        {item.video ? t('Open video','Открыть видео') : t('Slides · PDF','Слайды · PDF')} ↗</a>
                </div>
            </div>
        </div>
    </dialog>
}
