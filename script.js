const generateButton = document.querySelector(".generate-button");
const adviceId = document.querySelector(".advice-id");
const adviceContent = document.querySelector(".advice-content");
const loadingSpinner = document.querySelector(".spinner");

const handleGenerateButton = async () => {
  // disable pe button
  generateButton.setAttribute("disabled", true);
  loadingSpinner.classList.remove("hide");

  const response = await fetch("https://api.adviceslip.com/advice");
  const data = await response.json();
  console.log(data);

  // enable pe button
  generateButton.removeAttribute("disabled");
  loadingSpinner.classList.add("hide");

  adviceId.innerText = data.slip.id;
  adviceContent.innerText = `"${data.slip.advice}"`;

  generateButton.innerHTML = `
  <img src="./images/icon-dice.svg"/>`;
};

generateButton.addEventListener("click", handleGenerateButton);

handleGenerateButton();
