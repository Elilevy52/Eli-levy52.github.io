// The KLiQ illustration: the button raises the gate and lets the car through.
const gate = document.getElementById('gate');

gate.addEventListener('click', () => {
  const open = gate.parentElement.classList.toggle('open');
  gate.textContent = open ? 'Close the gate' : 'Open the gate';
});
