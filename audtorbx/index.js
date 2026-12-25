const form = document.querySelector('form');
const rbxInput = form.querySelector('input[type="number"]');
const audOutput = document.querySelector('input[readonly]');
const rate = 0.0187;
const mode = 2

function updateOutput(mode) {
  if (mode == 2) {
    const amount = parseFloat(rbxInput.value) || 0;
    audOutput.value = Math.floor((amount / rate).toFixed(10));
  }
}

rbxInput.value = 1;
updateOutput(mode);

rbxInput.addEventListener('input', () => updateOutput(mode));
