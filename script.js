const pages=document.querySelectorAll("page");
const navLinks=document.querySelectorAll(".nav-links a");
window.addEventListener("scroll",()=>{
    let current="";
    pages.forEach((page)=>{
        const pageTop=page.offsetTop-120;
        if(scrollY>=pageTop){
            current=page.getAttribute("id");
        }
    });
    navLinks.forEach((link)=>{
        link.classList.remove("active");
        if(link.getAttribute("href")==="#"+current){
            link.classList.add("active");
        }
    });
});