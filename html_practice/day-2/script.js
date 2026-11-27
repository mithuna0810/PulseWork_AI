// let box=document.getElementById("box");
// console.log(box);
// box.innerHTML="<h1>Madhu</h1>";
// box.style.backgroundColor="burlywood";
// box.style.width="100%";

// //Event Listener

// function change()
// {
//     box.style.backgroundColor="pink";
// }

// function previous()
// {
//     box.style.backgroundColor="burlywood";
// }

let body=document.getElementsByTagName("body")[0];
console.log(body);

function Toggle()
{
    body.classList.toggle("dark");
}
