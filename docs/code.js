// Show what a share link holds. Reads only the fragment, in the browser:
// it is never sent to the server.
const raw = decodeURIComponent(location.hash.slice(1));
const channel = location.pathname.startsWith('/code/channel');
const key = /^[0-9a-fA-F]{64}/.test(raw) ? raw.slice(0, 64) : '';
let name = key ? raw.slice(65) : raw;
name = name.slice(0, 64);
const kind = channel ? (key ? 'private channel' : 'channel') : 'contact';
document.getElementById('what').textContent = 'A GrayMesh ' + kind;
const label = channel && !key ? '#' + name : name;
if (name) {
  document.getElementById('name').textContent = label;
  document.getElementById('kind').textContent = kind;
  document.getElementById('who').hidden = false;
}
