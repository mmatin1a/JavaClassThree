
let account = document.getElementById("account")

let deleteBtn = document.getElementById("deleteBtn")

let name = document.getElementById("name")
let delMsg = document.getElementById("delMsg")

name.addEventListener ("keyup", () =>{

  if (name.value == "Delete") {
    deleteBtn.removeAttribute ("disabled")
     
  }
  else{
    deleteBtn.setAttribute("disabled", true)
  }
  

})

deleteBtn.addEventListener ("click", ()=>{
    account.innerText = "";
    name.value = "";
    delMsg.innerText = "The account is successfully deleted.";
    // delMsg.style.color = "red";
})
