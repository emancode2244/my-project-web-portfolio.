//add class active to header on scroll

let header = document . querySelector("header")

window.onscrolly = function(){
    if (this.scroll >= 50) {
        header.classList.add("active")
    }
    else{
        header.classList.remove("active")
    }
}
// responsive part

let nav_links = document.getElementById("links");

function Open_Colose_Menu() {
    nav_links.classList.loggle("active")

}