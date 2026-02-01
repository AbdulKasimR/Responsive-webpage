var sidebar = document.querySelector(".sidebar")
function change()
{
  sidebar.style.left="0"
}
function closee()
{
 sidebar.style.left="-60%"   
}
var search = document.getElementById("ssearch")
var productcontainer = document.querySelector(".productsection")
var elements = productcontainer.querySelectorAll("div")

search.addEventListener("keyup",function(){
  var enteredvalue = event.target.value.toUpperCase()

  for(count=0;count<elements.length;count=count+1)
  {   
    var productname = elements[count].querySelector("p").textContent

    if(productname.toUpperCase().indexOf(enteredvalue)<0)
    {
      elements[count].style.display="none"
    }
    else{
      elements[count].style.display="block"
    }
  }

})