const btn = document.querySelector(".expand-button");
const imgContainer = document.querySelector(".img-gallery__grid");
let maxHeight = 600;

const updateGalleryState = () => {
    if(window.getComputedStyle(imgContainer).flexDirection == "column" && imgContainer.scrollHeight > maxHeight){
    imgContainer.classList.add("can-expand");
    btn.style.display = "block";}
    else{
        imgContainer.classList?.remove("can-expand");
        btn.style.display = "none";
    }
}
updateGalleryState();
const resizeObserver = new ResizeObserver(() => {
    updateGalleryState();
});
resizeObserver.observe(imgContainer);

btn.addEventListener("click", (event)=>{
    maxHeight += 600;
    imgContainer.style.setProperty("--max-height", maxHeight + "px")
    if(maxHeight >= imgContainer.scrollHeight){
        btn.style.display = "none";
        imgContainer.classList.remove("can-expand");
    }
})