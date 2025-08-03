/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const convertBtn = document.getElementById("convert-btn");

convertBtn.addEventListener("click", function () {
  const inputValue = document.getElementById("input-number").value;
  const errorMessageElement = document.getElementById("error-message");
  //clear any previous error message
  errorMessageElement.innerHTML = "";

  if (!inputValue || isNaN(inputValue) || Number(inputValue) <= 0) {
    errorMessageElement.innerHTML =
      "<p style='color: white;'>Please enter a valid positive number.</p>";
    return; // Exit the function if input is invalid
  }
  lengthConverter(inputValue);
  volumeConverter(inputValue);
  massConverter(inputValue);
  document.getElementById("input-number").value = "";
});

function lengthConverter(units) {
  const feet = (units * 3.281).toFixed(3);
  const meter = (units / 3.281).toFixed(3);
  let lengthConversion = "";
  lengthConversion = document.getElementById(
    "length-coversion"
  ).innerHTML = `<p> ${units} meters = ${feet} feet | ${units} feet = ${meter} meters </p>`;
  return lengthConversion;
}

function volumeConverter(units) {
  const liters = (units * 0.264).toFixed(3);
  const gallons = (units / 0.264).toFixed(3);
  let volumeConversion = "";
  volumeConversion = document.getElementById(
    "volume-coversion"
  ).innerHTML = `<p> ${units} liters = ${gallons} gallons | ${units} gallons = ${liters} liters </p>`;
  return volumeConversion;
}

function massConverter(units) {
  const kiloGrams = (units / 2.204).toFixed(3);
  const pounds = (units * 2.204).toFixed(3);
  let massConversion = "";
  massConversion = document.getElementById(
    "mass-coversion"
  ).innerHTML = `<p> ${units} kilograms = ${pounds} pounds | ${units} pounds = ${kiloGrams} kilograms </p>`;
  return massConversion;
}
