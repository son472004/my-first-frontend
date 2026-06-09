// Quản lý việc chuyển đổi Giao diện Tối / Sáng
const themeToggleBtn = document.getElementById('theme-toggle');

themeToggleBtn.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
    
    // Cập nhật trạng thái chữ trên nút bấm
    if(document.body.classList.contains('dark-mode')) {
        themeToggleBtn.textContent = "Chế độ sáng";
    } else {
        themeToggleBtn.textContent = "Chế độ tối";
    }
});