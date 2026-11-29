// Подставляем текущий год в подвал
var year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}

// Подсвечиваем ссылку текущей страницы в меню
var page = location.pathname.split("/").pop() || "index.html";
var links = document.querySelectorAll("nav a");
for (var i = 0; i < links.length; i++) {
  if (links[i].getAttribute("href") === page) {
    links[i].style.fontWeight = "bold";
  }
}
