/**
 * This file will automatically be loaded by webpack and run in the "renderer" context.
 * To learn more about the differences between the "main" and the "renderer" context in
 * Electron, visit:
 *
 * https://electronjs.org/docs/tutorial/process-model
 *
 * By default, Node.js integration in this file is disabled. When enabling Node.js integration
 * in a renderer process, please be aware of potential security implications. You can read
 * more about security risks here:
 *
 * https://electronjs.org/docs/tutorial/security
 *
 * To enable Node.js integration in this file, open up `main.js` and enable the `nodeIntegration`
 * flag:
 *
 * ```
 *  // Create the browser window.
 *  mainWindow = new BrowserWindow({
 *    width: 800,
 *    height: 600,
 *    webPreferences: {
 *      nodeIntegration: true
 *    }
 *  });
 * ```
 */

import './index.css';

console.log('👋 Renderer loaded');

const btn = document.getElementById('ping')
const out = document.getElementById('out')
if (btn) {
  btn.addEventListener('click', async () => {
    out.textContent = 'Calling...'
    try {
      const res = await fetch('http://localhost:3000/api/fdms/proxy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ path: '/ping', method: 'POST', data: { deviceID: 0 } }),
      })
      const json = await res.json()
      out.textContent = JSON.stringify(json, null, 2)
    } catch (e) {
      out.textContent = String(e)
    }
  })
}
