const buttons = document.querySelectorAll("[data-cart-button]");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const added = button.classList.toggle("is-added");
    const type = button.dataset.cartButton;

    if (type === "basic") {
      button.setAttribute("aria-label", added ? "Added to Cart. Click to reset." : "Add to Cart");
    } else {
      button.setAttribute("aria-label", added ? "Added to Cart. Click to reset." : "Add to Cart");
    }
  });
});
