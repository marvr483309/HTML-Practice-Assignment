/*Adds Show/Hide Toggle Function to "Click Me" Button*/
function toggle() {
    var x = document.getElementById("funfact-panel");
        if(x.style.display === "none") {
            x.style.display = "block";
            }
            else {
                x.style.display = "none";
                }
            }