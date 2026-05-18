let allchars=["a","b","c","d","e","f","g","h","i","j","k","l","m",
  "n","o","p","q","r","s","t","u","v","w","x","y","z","A","B","C","D","E","F","G","H","I","J","K","L","M",
  "N","O","P","Q","R","S","T","U","V","W","X","Y","Z","0","1","2","3","4","5","6","7","8","9","!","@","#","$","%","^","&","*","(",")","-","+","="]
let passwordel=document.getElementById("password")
let generateel=document.getElementById("generate1")
let generatel=document.getElementById("generate2")
function password(length){
    let password=""
    let password2=""
    for(let i=0;i<length;i++){
        let passindex=Math.floor(Math.random()*allchars.length)
        password+=allchars[passindex]

        let passindex2=Math.floor(Math.random()*allchars.length)
        password2+=allchars[passindex2]
    }
    generateel.value=password
    generatel.value=password2
}
function copytext(inputId){
    let text=document.getElementById(inputId).value
    navigator.clipboard.writeText(text)
    alert("copied")
    iconElement.innerHTML="✔"
}
