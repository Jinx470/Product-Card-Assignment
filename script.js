const addToCartButton = document.querySelector(".add-to-cart");
addToCartButton.addEventListener("click", function(){
    addToCartButton.textContent = "Added ✔️";
    addToCartButton.disabled = true;
    setTimeout(()=>{
        addToCartButton.textContent = "Add to Cart";
    addToCartButton.disabled = false;
    },1500)
})