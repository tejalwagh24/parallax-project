const progressBar =
document.getElementById("progress-bar");

window.addEventListener("scroll", () => {

const scrollTop =
document.documentElement.scrollTop;

const scrollHeight =
document.documentElement.scrollHeight -
document.documentElement.clientHeight;

const percentage =
(scrollTop / scrollHeight) * 100;

progressBar.style.width = percentage + "%";
});

const reveals =
document.querySelectorAll(".reveal");

function revealContent(){

reveals.forEach(item => {

const top =
item.getBoundingClientRect().top;

if(top < window.innerHeight - 100){
item.classList.add("active");
}

});

}

window.addEventListener("scroll", revealContent);

revealContent();

document
.getElementById("topBtn")
.addEventListener("click", () => {

window.scrollTo({
top:0,
behavior:"smooth"
});

});