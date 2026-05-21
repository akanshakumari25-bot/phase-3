let Btn = document.querySelector("#btn");

Btn.onclick = ()=>{
    let input = document.querySelector("input");
    let ul = document.querySelector("ul");

     if( input.value ===""){
        alert("Enter the task");
        return;
    }
    let list = document.createElement("li");

    ul.appendChild(list)
    list.innerText=input.value
   

   let deleteBtn = document.createElement("button")

    deleteBtn.innerText="Delete"

    list.appendChild(deleteBtn)

    deleteBtn.onclick=()=>{
        list.remove();

           

    }

    


    input.value = "";



    
}
