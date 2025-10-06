// Đổi ảnh chính khi người dùng chọn ảnh nhỏ
function changeImage(imgElement) {
    document.getElementById("mainImg").src = imgElement.src;
}

// Khi người dùng chọn size, đổi giá
function selectSize(btn, price) {
    // Bỏ active cũ
    document.querySelectorAll(".size-options button").forEach(b => b.classList.remove("active"));
    // Gán active mới
    btn.classList.add("active");
    // Cập nhật giá
    document.getElementById("price").textContent = "$" + price.toFixed(2);
}