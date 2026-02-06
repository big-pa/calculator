let blast = document.querySelectorAll("button");

blast.forEach(function (button) {
    
button.addEventListener("click", function() {
 let maths = this.innerHTML;

 let add = document.getElementById("display");



if ( maths === "C" ) {
 add.innerHTML ="";
}

else if(maths === "=") {
try{
let result = eval(add.innerHTML);

add.innerHTML= result;
}

catch (err){
add.innerHTML = "Error";
}
} else{
add.innerHTML += maths;
}

})

})