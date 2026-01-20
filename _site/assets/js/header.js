const dropdownBtn = document.querySelector(".dropdown-button");
const dropdownList = document.querySelector(".dropdown-list");

dropdownBtn.addEventListener("click", (event)=>{
    dropdownBtn.setAttribute("aria-is-expanded", true);
    dropdownBtn.textContent = "More ▲";
    dropdownList.style.display = "block";
    event.stopPropagation();
});

document.addEventListener("click", (event)=>{
    if(event.target != dropdownBtn && !dropdownBtn.contains(event.target)){
        dropdownBtn.setAttribute("aria-is-expanded", false);
        dropdownBtn.textContent = "More ▼";
        dropdownList.style.display = "none";
    }
});