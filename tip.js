let Bttn = document.querySelector("#Bttn");

Bttn.onclick = () => {

let Num1 = Number(document.querySelector("#firstinput").value );  
let Num2 = Number(document.querySelector("#secondinput").value );  
let Num3 = Number(document.querySelector("#thirdinput").value );  

let result = document.querySelector("#header");

let tip = (Num1) *(Num2) / 100;

let totalBill = (Num1) + tip;

let totalPerPerson = totalBill /(Num3);

result.innerText =  "Result :"+totalPerPerson+ " For each person";

}