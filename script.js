const display=document.getElementById("display");
const clearE1=document.getElementById("clear");
const equ=document.getElementById("equ");
function addToDisplay(value){
    display.value+=value;
};
function calculate(){
    try{
   const result= eval(display.value);
   display.value=result;
    }
    catch(error){
        display.value="invalid operation!";
    }
}
clearE1.addEventListener('click',function(){
    display.value=" ";
});
