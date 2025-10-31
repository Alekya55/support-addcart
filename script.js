const boxes = document.querySelectorAll(".box");
const totalPrice = document.querySelector(".total");

boxes.forEach((box) => {
  const radio = box.querySelector("input[type='radio']");

  radio.addEventListener("change", () => {
    boxes.forEach((b) => b.classList.remove("active"));
    box.classList.add("active");

    const priceText = box.querySelector(".price").textContent;
    const priceValue = parseFloat(priceText.replace("DKK", "").trim());

    totalPrice.textContent = `Total: ${priceValue.toFixed(2)} DKK`;
  });
});



   