import React from 'react';
import ReactDOM from 'react-dom';
// import './reducers/index.scss';
import './index.css'
import App from './App';
import * as serviceWorker from './serviceWorker';
import store from "./reducers/store";
import {Provider} from "react-redux";
import {BrowserRouter} from "react-router-dom";


const root = document.getElementById('root')
const mount = root.hasChildNodes() ? ReactDOM.hydrate : ReactDOM.render
const ru = window.location.pathname.endsWith('/ru/')
document.documentElement.lang = ru ? 'ru' : 'en'

mount(
    <BrowserRouter>
        <Provider store={store}>
            <App ru={ru}/>
        </Provider>
    </BrowserRouter>
    , root);


serviceWorker.unregister();
