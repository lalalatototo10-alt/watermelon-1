// 버튼 인터랙션

const button = document.querySelector("button");

button.addEventListener("mouseenter", () => {
  button.style.letterSpacing = "1px";
});

button.addEventListener("mouseleave", () => {
  button.style.letterSpacing = "0px";
});