const dropdownBtn = document.querySelector(".dropdown-button");
const dropdownList = document.querySelector(".dropdown-list");

dropdownBtn.addEventListener("click", (event)=>{
    dropdownBtn.setAttribute("isExpanded", true);
    dropdownList.style.display = "block";
    event.stopPropagation();
});

document.addEventListener("click", (event)=>{
    if(event.target != dropdownBtn && !dropdownBtn.contains(event.target)){
        dropdownBtn.setAttribute("isExpanded", false);
        dropdownList.style.display = "none";
    }
});