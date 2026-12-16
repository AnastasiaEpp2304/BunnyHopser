function toggleMenu() {
    const menu = document.getElementById("menu");

    if (menu === null) {
        alert("Меню не найдено!");
        return;
    }

    menu.classList.toggle("active");
}