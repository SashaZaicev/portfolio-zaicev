import React from 'react'
import ReactDOM from 'react-dom'
import {act} from 'react-dom/test-utils'
import {expect, test, vi} from 'vitest'
import App from './App'
import emailjs from 'emailjs-com'
vi.mock('emailjs-com', () => ({default:{sendForm:vi.fn()}}))

test('switches language, CV and theme, and keeps project anchors', () => {
    const root = document.createElement('div')
    document.body.appendChild(root)
    try {
        act(() => { ReactDOM.render(<App/>,root) })
        const theme = root.querySelector('.tools button')
        expect(root.querySelector('.language').pathname).toBe('/ru/')
        expect(root.querySelector('.cv').href).toContain('cv-EN.pdf')
        act(() => {theme.click(); ReactDOM.render(<App ru/>, root)})
        expect(root.querySelector('.cv').href).toContain('cv-RU.pdf')
        expect(root.querySelector('.day')).toBeTruthy()
        expect(root.querySelector('.language').pathname).toBe('/')
        for (const image of root.querySelectorAll('.case img')) {
            expect(image.width).toBeGreaterThan(0)
            expect(image.height).toBeGreaterThan(0)
            expect(image.srcset.split(', ')).toHaveLength(4)
            expect(image.src).toMatch(/\.webp$/)
            expect(image.loading || image.getAttribute('loading')).toBe('lazy')
        }
        for (const link of root.querySelectorAll('nav a')) expect(root.querySelector(link.hash)).toBeTruthy()
        expect(root.querySelectorAll('.case')).toHaveLength(6)
    } finally {act(()=>{ReactDOM.unmountComponentAtNode(root)});root.remove()}
})

test('keeps form data on failure and clears it after a successful retry', async () => {
    const root = document.createElement('div')
    document.body.appendChild(root)
    try {
        act(() => {ReactDOM.render(<App/>,root)})
        const form=root.querySelector('form')
        const message=form.querySelector('textarea')
        message.value='test'
        emailjs.sendForm.mockRejectedValueOnce(new Error()).mockResolvedValueOnce({})
        const submit=()=>form.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}))
        await act(async()=>{submit()})
        expect(message.value).toBe('test')
        await act(async()=>{submit()})
        expect(message.value).toBe('')
    } finally {act(()=>{ReactDOM.unmountComponentAtNode(root)});root.remove()}
})

test('opens the localized case, closes it and switches to the video', () => {
    const root = document.createElement('div')
    document.body.appendChild(root)
    const proto = window.HTMLDialogElement.prototype
    const original = Object.getOwnPropertyDescriptor(proto, 'showModal')
    proto.showModal = function () { this.open = true }
    try {
        act(() => { ReactDOM.render(<App/>, root) })
        const cards = root.querySelectorAll('.case button')
        act(() => { cards[0].click() })
        expect(root.querySelector('dialog[open] h2').textContent).toBe('Checkup')
        expect(root.querySelector('dialog .secondary').href).toContain('Checkup-Demo-EN.pdf')
        act(() => { root.querySelector('dialog').dispatchEvent(new Event('close')) })
        expect(root.querySelector('dialog')).toBeNull()
        act(() => { ReactDOM.render(<App ru/>,root) })
        act(() => { cards[5].click() })
        expect(root.querySelector('video').src).toContain('Easter-Eggs-RU.mp4')
    } finally {
        if (original) Object.defineProperty(proto, 'showModal', original)
        else delete proto.showModal
        act(() => { ReactDOM.unmountComponentAtNode(root) })
        root.remove()
    }
})
