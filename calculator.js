let display = document.getElementById("display");
let buttons = document.querySelectorAll(".btn");

buttons.forEach(function(button){
button.addEventListener("click",function(){
   let item = button.innerText ;
   if(item == "="){
    display.value = eval(display.value);
   }else if(item == "C"){
    display.value = "";
   }else if(item == "⌫"){
    display.value = display.value.slice(0,-1);
   }else if(item == "%"){
    display.value = display.value / 100;
   }
   else{
    display.value += item;
   }
});
});