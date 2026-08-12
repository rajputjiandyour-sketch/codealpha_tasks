tabLink = document.querySelectorAll(".tab-links");
tabContent = document.querySelectorAll(".tab-contents");
projectCard = document.querySelectorAll(".project-container");
summary = document.querySelector(".certificateabout");
buttons = document.querySelectorAll(".btn")
gridContainer = document.querySelector(".grid-container")
showText = document.querySelector(".show-ach");
let hideTimeout1,hideTimeout2;
listOpen = document.querySelector(".list-open");
function openTab(tab){
tabLink.forEach((link)=>link.classList.remove("active-link"));
tabContent.forEach((link)=>link.classList.remove("active-tab"));
event.currentTarget.classList.add("active-link");
 currentTab = document.getElementById(tab);
 currentTab.classList.add("active-tab");

}

setInterval(()=>{projectCard.forEach((item,ind)=>{
   
    setTimeout(()=>{
        item.classList.add("animation");
        

    }, ind * 500)

    item.addEventListener("transitionend", ()=>{
        item.classList.remove("animation");
    })
})},projectCard.length * 500 + 1000);



buttons.forEach((button,i)=>{
   button.addEventListener("mouseover", ()=>{
    clearTimeout(hideTimeout1);
    clearTimeout(hideTimeout2);
  if(i == 0){
      gridContainer.classList.remove("grid-no");
gridContainer.classList.remove("grid-hide");

requestAnimationFrame(()=>{  //for time frame
    requestAnimationFrame(()=>{
 gridContainer.classList.add("grid-show");
    });

})


  }
if(i !== 0){
    if(gridContainer.classList.contains("grid-show")){
        gridContainer.classList.add("grid-hide")
gridContainer.classList.remove("grid-show")

setTimeout(() => {
        gridContainer.classList.add("grid-no")
    }, 100);
    }

span = document.createElement("span");
span.innerHTML = "nothing to display will be updated soon.."
showText.appendChild(span);
}
    }) 
 
})


buttons.forEach((button,i)=>{
   button.addEventListener("mouseleave", ()=>{
if(i == 0){
  hideTimeout1 =   setTimeout(() => {
        gridContainer.classList.add("grid-hide")
gridContainer.classList.remove("grid-show")
    }, 350);

      hideTimeout2 =  setTimeout(() => {
        gridContainer.classList.add("grid-no")
    }, 360);
}

if(i !== 0){
span.remove();
span = null;

 }
    }) 
 
})

//function for responsiveness
function openmenu(){
    listOpen.style.right = "0";
}

function closemenu(){
    listOpen.style.right = "-150px";
}


