const form = document.querySelector('form');
const rbxInput = form.querySelector('input[type="number"]');
const audOutput = document.querySelector('input[readonly]');
const rate = 0.0187;
const mode = 1

function updateOutput(mode) {
  if (mode == 1) {
    const amount = parseFloat(rbxInput.value) || 0;
    audOutput.value = (amount * rate).toFixed(4);
  }
}

rbxInput.value = 1;
updateOutput(mode);

rbxInput.addEventListener('input', () => updateOutput(mode));
