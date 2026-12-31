import React, {useEffect, useState} from 'react'

export default function Contacts({ru}) {
    const [state,setState] = useState('initial')
    useEffect(() => { setState('idle') }, [])
    const t = (en,rus) => ru ? rus : en
    const offline = typeof window !== 'undefined' && window.location.protocol === 'file:'
    async function send(e) {
        e.preventDefault()
        if (offline || state === 'initial' || state === 'sending') return
        const form = e.currentTarget
        setState('sending')
        try {
            const {default: emailjs} = await import('emailjs-com')
            await emailjs.sendForm('service_1i4a8m8', 'template_f61p9zj', form, 'user_UvAgBrcpDMGIoNpmxFnZ0')
            form.reset()
            setState('sent')
        } catch {
            setState('error')
        }
    }
    return <details>
        <summary>{t('Try the demo form','Открыть демоформу')}</summary>
        <p>{offline ? t('Sending is disabled in this preview.', 'В этой версии для просмотра отправка отключена.') : t('Messages go to a test inbox. For work enquiries, use LinkedIn or Telegram.','Письма попадают в тестовый ящик. По работе пишите в LinkedIn или Telegram.')}</p>
        <form onSubmit={send} id="contactform" name="contact" method="post">
            <input type="hidden" name="contact_number"/>
            <label>{t('Name','Имя')}<input name="from_name" required/></label>
            <label>Email<input name="user_email" type="email" required/></label>
            <label>{t('Message','Сообщение')}<textarea name="message" required/></label>
            <button type="submit" className="primary" disabled={offline || state==='initial' || state==='sending'}>{state==='sending' ? '…' : t('Send test message','Отправить тестовое сообщение')}</button>
            <span role="status">{state==='error' ? t('Could not send. Try again.','Ошибка отправки. Попробуйте ещё раз.') : state==='sent' && t('Test message sent.','Тестовое сообщение отправлено.')}</span>
        </form>
    </details>
}
