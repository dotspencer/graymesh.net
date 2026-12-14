// Show what a share link holds. Reads only the fragment, in the browser:
// it is never sent to the server. Format: #<kind>.<rest> (see graymesh docs/links.md).
const hash = location.hash.slice(1);
const dot = hash.indexOf('.');
const kind = dot < 0 ? hash : hash.slice(0, dot);
const rest = dot < 0 ? '' : hash.slice(dot + 1);
const keyed = /^[0-9a-fA-F]{64}(\.|$)/.test(rest);
let name = keyed ? rest.slice(65) : rest;
// A contact's verify token (16 hex) comes before the name.
if (kind === 'contact' && keyed) name = name.replace(/^[0-9a-fA-F]{16}(\.|$)/, '');
try { name = decodeURIComponent(name); } catch (e) {}
name = name.slice(0, 64);
let what = 'code';
if (kind === 'contact' && keyed) what = 'contact';
else if (kind === 'channel' && keyed && name) what = 'private channel';
else if (kind === 'channel' && !keyed && name) { what = 'channel'; name = '#' + name; }
else name = '';
document.getElementById('what').textContent = 'A GrayMesh ' + what;
if (name) {
  document.getElementById('name').textContent = name;
  document.getElementById('kind').textContent = what;
  document.getElementById('who').hidden = false;
}
