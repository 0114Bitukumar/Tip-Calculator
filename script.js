// Get input elements
const billInput = document.getElementById("billAmount");
const tipInput = document.getElementById("tipPercent");
const peopleInput = document.getElementById("peopleCount");
const resultDiv = document.getElementById("result");

// Add event listeners (auto update)
[billInput, tipInput, peopleInput].forEach(input => {
  input.addEventListener("input", calculateTip);
});

function calculateTip() {
  let bill = parseFloat(billInput.value) || 0;
  let tipPercent = parseFloat(tipInput.value) || 0;
  let people = parseInt(peopleInput.value) || 1;

  let tip = (bill * tipPercent) / 100;
  let total = bill + tip;
  let perPerson = total / people;

  resultDiv.innerHTML = `
    <p>Tip Amount: ₹${tip.toFixed(2)}</p>
    <p>Total Bill: ₹${total.toFixed(2)}</p>
    <p>Each Person Pays: ₹${perPerson.toFixed(2)}</p>
  `;
}
