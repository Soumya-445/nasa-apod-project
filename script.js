const apiKey = "IeHuKANgtCynilJoVFCqETRCcb1pM57sT2bGS83p";
const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const imageContainer = document.getElementById("current-image-container");
const historyList = document.getElementById("search-history");
// Load current image on page load
document.addEventListener("DOMContentLoaded", function(){
getCurrentImageOfTheDay();
addSearchToHistory();
});
// Fetch today's image
async function getCurrentImageOfTheDay(){
try{
const currentDate = new Date().toISOString().split("T")[0];
const response = await fetch(`https://api.nasa.gov/planetary/apod?date=${currentDate}&api_key=${apiKey}`);
const data = await response.json();
displayImage(data);
}catch(error){
imageContainer.innerHTML = "Error loading today's image";
}
}
// Fetch image for selected date
async function getImageOfTheDay(date){
try{
const response = await fetch(`https://api.nasa.gov/planetary/apod?date=${date}&api_key=${apiKey}`);
const data = await response.json();
displayImage(data);
saveSearch(date);
addSearchToHistory();
}catch(error){
imageContainer.innerHTML = "Error loading image";
}
}
// Display image in UI
function displayImage(data){
imageContainer.innerHTML = `
<h2>${data.title}</h2>
<img src="${data.url}" alt="${data.title}">
<p>${data.explanation}</p>
`;
}
// Save date to local storage
function saveSearch(date){
let searches = JSON.parse(localStorage.getItem("searches")) || [];
if(!searches.includes(date)){
searches.push(date);
}
localStorage.setItem("searches", JSON.stringify(searches));
}
// Show search history
function addSearchToHistory(){
historyList.innerHTML = "";
let searches = JSON.parse(localStorage.getItem("searches")) || [];
searches.forEach(date => {
let li = document.createElement("li");
li.textContent = date;
li.addEventListener("click", () => {
getImageOfTheDay(date);
});
historyList.appendChild(li);
});
}
// Form submit
form.addEventListener("submit", function(e){
e.preventDefault();
const date = input.value;
getImageOfTheDay(date);
});