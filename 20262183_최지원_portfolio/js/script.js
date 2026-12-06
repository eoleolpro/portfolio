$(document).ready(function(){
    $('.slider').bxSlider({
        mode: 'horizontal',
        auto: false,
        controls: true,
        pager: true
    });
});

document.addEventListener("DOMContentLoaded", function(){
    const hamburger = document.querySelector(".hamburger");
    const menu = document.querySelector(".menu");
    const menuLinks = document.querySelectorAll(".menu a");

    hamburger.addEventListener("click", function(){
        menu.classList.toggle("active");
        hamburger.setAttribute(
            "aria-expanded",
            menu.classList.contains("active")
        );
    });

    menuLinks.forEach(function(link){
        link.addEventListener("click", function(){
            menu.classList.remove("active");
            hamburger.setAttribute("aria-expanded","false");
        });
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const tabs = document.querySelectorAll('.tab');
    const projects = document.querySelectorAll('.project');

    tabs.forEach(function(tab) {
        tab.addEventListener('click', function() {
            tabs.forEach(function(item) {
                item.classList.remove('active');
            });
            tab.classList.add('active');
            const category = tab.dataset.category;
            projects.forEach(function(project) {
                if (category === "all" || project.dataset.category === category){
                    project.style.display = "block";
                } else {
                    project.style.display = "none";
                }
            });
        });
    });
});