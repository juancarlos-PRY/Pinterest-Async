import Header from './components.js/Header.js/Header.js'
import Home from './components.js/Home/Home';
import printImage from './FetchApi/printImage';
import './style.css'


const app = document.querySelector('#app');


Header(app);
app.append(Home());
printImage();
