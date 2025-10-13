// Đổi ảnh chính khi người dùng chọn ảnh nhỏ
function changeImage(imgElement) {
    document.getElementById("mainImg").src = imgElement.src;
}

function selectSize(btn, price) {
    // Bỏ trạng thái active cũ
    document.querySelectorAll(".size-options button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    // Cập nhật giá ở khung SUPER SALE
    const formattedPrice = "$" + price.toFixed(2);
    document.getElementById("price").textContent = formattedPrice;

    // Đồng bộ giá với phần PRODUCT SUMMARY
    const summaryPrice = document.getElementById("summaryPrice");
    if (summaryPrice) summaryPrice.textContent = formattedPrice;
}

mainImg.style.opacity = 0;
setTimeout(() => {
    mainImg.src = newSrc || element.src;
    mainImg.style.opacity = 1;
}, 200);
