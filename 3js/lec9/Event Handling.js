let button  = document.getElementById("btn");

button.addEventListener("dblclick", function() {
    alert("You have clicked the button");
    document.querySelector(".box").innerHTML = "<b> Yay you have clicked</b> you have clicked the button"
});
button.addEventListener("contextmenu", function() {
    alert("Dont hack us by right click Please!!");
});
button.addEventListener("keydown", function() {
    alert("Dont press any key Please!!");
});
