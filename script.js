window.addEventListener("scroll",()=>{

const header=document.querySelector("header");

if(window.scrollY>20){

header.style.boxShadow="0 15px 35px rgba(0,0,0,.15)";

}else{

header.style.boxShadow="0 10px 30px rgba(0,0,0,.08)";

}

});// Sticky Header

window.addEventListener("scroll",()=>{

const header=document.querySelector("header");

if(window.scrollY>20){

header.style.boxShadow="0 15px 35px rgba(0,0,0,.15)";

}else{

header.style.boxShadow="0 10px 30px rgba(0,0,0,.08)";

}

});

// Counter Animation

const counters=document.querySelectorAll(".counter");

counters.forEach(counter=>{

const updateCounter=()=>{

const target=+counter.getAttribute("data-target");

const current=+counter.innerText;

const increment=target/100;

if(current<target){

counter.innerText=Math.ceil(current+increment);

setTimeout(updateCounter,20);

}else{

counter.innerText=target+"+";

}

};

updateCounter();

});// Service Card Animation

const serviceCards = document.querySelectorAll(".service-card");

serviceCards.forEach(card => {

card.addEventListener("mouseenter", () => {

card.style.transition = "0.35s";

});

});// Workflow Animation

const workflowCards = document.querySelectorAll(".workflow-card");

workflowCards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-12px) scale(1.03)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0) scale(1)";

});

});/* Dashboard Animation */

const dashboardBoxes = document.querySelectorAll(".dashboard-box");

dashboardBoxes.forEach(box=>{

box.addEventListener("mouseenter",()=>{

box.style.transition="0.35s";

});

});/* Revenue Cards Animation */

const revenueCards = document.querySelectorAll(".revenue-card");

revenueCards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transition="0.35s";

});

});/* Partner Card Animation */

const partnerCards=document.querySelectorAll(".partner-card");

partnerCards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transition="0.35s";

});

});/* Roadmap Animation */

const roadmapItems = document.querySelectorAll(".content");

const roadmapObserver = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

},{threshold:0.2});

roadmapItems.forEach(item=>{

item.style.opacity="0";

item.style.transform="translateY(40px)";

item.style.transition="all .8s ease";

roadmapObserver.observe(item);

});// FAQ Auto Close

const details = document.querySelectorAll("details");

details.forEach((targetDetail)=>{

targetDetail.addEventListener("toggle",()=>{

if(targetDetail.open){

details.forEach(detail=>{

if(detail!==targetDetail){

detail.removeAttribute("open");

}

});

}

});

});