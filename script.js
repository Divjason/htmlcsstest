const buttons = document.querySelectorAll(".buy-btn");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    alert("실제 구매 기능은 없습니다 🙂");
  });
});
