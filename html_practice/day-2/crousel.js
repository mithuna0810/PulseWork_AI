let ml=0;
// setTimeout(()=>{
//     console.log("Power Fail");
//     console.log("Power On")
// },2000)

let sunny = document.getElementById("parent");
// sunny.style.marginLeft="-400%"

setInterval(()=>{
    sunny.style.marginLeft=-ml+"%";
    sunny.style.transition="2s";
    ml=ml+100;
    setTimeout(()=>{
       if(ml>400)
       {
        sunny.style.marginLeft=0;
        ml=100;
        sunny.style.transition="0s";
       }
    },1500) 
},2000)