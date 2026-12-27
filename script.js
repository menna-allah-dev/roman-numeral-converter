const input = document.getElementById("number");
const button = document.getElementById("convert-btn");
const div = document.getElementById("output");

const romanNumbers = (value) => {
  value = input.value;
  if (value === "") {
    div.innerText = "Please enter a valid number";
    div.style.display = "block";
    return;
  }
  else if (value === "-1") {
    div.innerText = "Please enter a number greater than or equal to 1";
    div.style.display = "block";
    return;
  }
  else if (value >= 4000) {
    div.innerText = "Please enter a number less than or equal to 3999";
    div.style.display = "block";
    return;
  }
  let result = "";
  const numerals = [
    { numeral: "M", value: 1000 },
    { numeral: "CM", value: 900 },
    { numeral: "D", value: 500 },
    { numeral: "CD", value: 400 },
    { numeral: "C", value: 100 },
    { numeral: "XC", value: 90 },
    { numeral: "L", value: 50 },
    { numeral: "XL", value: 40 },
    { numeral: "X", value: 10 },
    { numeral: "IX", value: 9 },
    { numeral: "V", value: 5 },
    { numeral: "IV", value: 4 },
    { numeral: "I", value: 1 }
  ];

  numerals.forEach(numeral => {
    while (value >= numeral.value) {
      result += numeral.numeral;
      value -= numeral.value;
    }
  });

  div.innerText = result;
  div.style.display = "block";
};
button.addEventListener("click", romanNumbers);
