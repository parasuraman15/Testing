import './style.css'
import { setupCounter } from './counter.js'

document.querySelector('#app').innerHTML = `
  <header class="header">
    <span class="badge">Live on Netlify</span>
    <h1>Welcome to <span class="accent">parasuram world</span></h1>
    <p class="subtitle">
      A small Vite project in your <code>D:\\Testing</code> folder — built locally, deployed globally.
    </p>
  </header>

  <main class="main">
    <section class="card">
      <h2>Interactive counter</h2>
      <p>Click the button to verify JavaScript is working.</p>
      <button id="counter" type="button" class="counter-btn"></button>
    </section>

    <section class="card">
      <h2>Quick links</h2>
      <ul class="links">
        <li><a href="https://vite.dev/" target="_blank" rel="noopener">Vite docs</a></li>
        <li><a href="https://docs.netlify.com/" target="_blank" rel="noopener">Netlify docs</a></li>
        <li><a href="https://github.com/" target="_blank" rel="noopener">GitHub</a></li>
      </ul>
    </section>
  </main>

  <footer class="footer">
    <p>Made with Vite · Ready for Netlify</p>
  </footer>
`

setupCounter(document.querySelector('#counter'))
