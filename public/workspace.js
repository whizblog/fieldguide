import { read, save, download } from './device.js';
const checks = [...document.querySelectorAll('[data-observed]')],
  notes = [...document.querySelectorAll('[data-field-note]')];
let saved = read('fieldguide:observations', {});
if (!saved || typeof saved !== 'object' || Array.isArray(saved)) saved = {};
function update() {
  for (const c of checks) {
    c.closest('[data-entry]').classList.toggle('observed', c.checked);
  }
  document.dispatchEvent(new Event('task:filter'));
}
for (const c of checks) {
  c.checked = saved[c.dataset.observed]?.observed === true;
  c.addEventListener('change', () => {
    saved[c.dataset.observed] = {
      ...saved[c.dataset.observed],
      observed: c.checked,
    };
    save('fieldguide:observations', saved);
    update();
  });
}
for (const n of notes) {
  n.value =
    typeof saved[n.dataset.fieldNote]?.note === 'string'
      ? saved[n.dataset.fieldNote].note
      : '';
  n.addEventListener('input', () => {
    saved[n.dataset.fieldNote] = {
      ...saved[n.dataset.fieldNote],
      note: n.value,
    };
    save('fieldguide:observations', saved);
  });
}
document.getElementById('observed-only').addEventListener('change', update);
document
  .getElementById('export-observations')
  .addEventListener('click', () =>
    download(
      'field-observations.json',
      JSON.stringify(saved, null, 2),
      'application/json',
    ),
  );
update();
