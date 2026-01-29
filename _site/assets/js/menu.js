document.addEventListener('scroll', (event) => {
    let menuItems = document.querySelectorAll(".menu__item");
    let sidePanel = document.querySelectorAll('.menu__side-panel li');
    sidePanel.forEach(element =>{
        element.classList.remove("viewing");
    })
    menuItems.forEach(element => {
        let rect = element.getBoundingClientRect();
        let midHeight = document.documentElement.clientHeight/2;
        if(rect.y < midHeight && rect.y + rect.height > midHeight){
            document.querySelector(".nav" + element.id).classList.add("viewing");
        }
    })
});
