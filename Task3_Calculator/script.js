let display = document.getElementById("display");

function press(val){
  if(display.value === "0"){
    display.value = val;
  }else{
    display.value += val;
  }
}

function clearDisplay(){
  display.value = "0";
}

function calculate(){
  try{
    display.value = eval(display.value);
  }catch{
    display.value = "Error";
  }
}
