import {experienceHTML} from './experience-engine.js';
const params = new URLSearchParams(location.search);
const pathMatch = location.pathname.match(/^\/birthday\/([^/]+)\/?$/);
let id = params.get('id') || (pathMatch ? pathMatch[1] : '');
try { id = decodeURIComponent(id); } catch {}
const root = document.querySelector('#app');
if (!id || !/^[a-zA-Z0-9_-]{12,80}$/.test(id)) {
  root.textContent = 'This birthday link is not valid. Please open the complete published link again.';
} else {
  fetch('/.netlify/functions/get-experience?id=' + encodeURIComponent(id))
    .then(async response => {
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || 'This birthday surprise could not be found.');
      return data;
    })
    .then(data => {
      if (!data.experience) throw new Error('Birthday data is missing. Please publish again.');
      document.open();
      document.write(experienceHTML(data.experience));
      document.close();
    })
    .catch(error => { root.textContent = error.message || 'Could not load this birthday surprise.'; });
}
