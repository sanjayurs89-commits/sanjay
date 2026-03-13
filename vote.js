alert("wake up daddys home")

function result(){
var name = document.getElementById("name").value;
var age = document.getElementById("age").value;
var res = document.getElementById("res")

if(age>=18){
    res.innerHTML =name+" "+"is eligible to vote"
}else{
    res.innerHTML =name+" "+"is still a child"
}
}
// alert(age)
// if(age>=18)
// alert("eligible to vote")
// else
// alert("not eligible to vote")    