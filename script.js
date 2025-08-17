//select popup box
//select popup overlay
var popupoverlay = document.querySelector(".popup-overlay")
var popupbox = document.querySelector(".popup-box")
var addpopupbutton = document.getElementById("add-popup-button")

addpopupbutton.addEventListener("click", function(){
    popupoverlay.style.display = "block"
    popupbox.style.display = "block"
})
//select cancel button
var cancelbutton=document.getElementById("cancel")
cancelbutton.addEventListener("click",function(event){
    event.preventDefault()
    popupoverlay.style.display = "none"
    popupbox.style.display = "none"
});
// select container,add-book,book-title,book-author,book-description
var container = document.querySelector(".container");
var addbook = document.getElementById("add-button");
var booktitle = document.getElementById("book title");
var bookauthor = document.getElementById("book author");
var bookdescription = document.getElementById("book description");

  add.addEventListener("click", function(event){
  event.preventDefault();
  var div = document.createElement("div");
  div.setAttribute("class", "book-container");
  container.append(div);
  div.innerHTML = ` <h2>${booktitle.value}</h2>
    <h5>${bookauthor.value}</h5>
    <p>${bookdescription.value}</p>
    <button onclick="deletebook(event)">Delete</button> `;
 
  popupoverlay.style.display = "none";
  popupbox.style.display = "none";
});
 // ✅ Select the delete button inside THIS new div
  function deletebook(event)
  {
     event.target.parentElement.remove()
  }