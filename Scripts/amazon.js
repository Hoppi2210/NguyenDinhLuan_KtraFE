function changeImage(element, newSrc) {
    const mainImg = document.getElementById("mainImg");
    mainImg.style.opacity = 0;
    setTimeout(() => {
        mainImg.src = newSrc || element.src;
        mainImg.style.opacity = 1;
    }, 200);

    document.querySelectorAll(".thumb-item").forEach(item => item.classList.remove("active"));
    if (element.classList.contains("thumb-item")) {
        element.classList.add("active");
    }
}

// Đổi size và đồng bộ giá
function selectSize(btn, price) {
    document.querySelectorAll(".size-options button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const formattedPrice = "$" + price.toFixed(2);

    
    document.getElementById("price").textContent = formattedPrice;

   
    const summaryPrice = document.getElementById("summaryPrice");
    if (summaryPrice) summaryPrice.textContent = formattedPrice;
}