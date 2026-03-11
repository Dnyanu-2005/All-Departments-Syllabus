function openDept(dept)
{
window.location.href = "departments/" + dept + ".html";
}


function scrollDept()
{
document.getElementById("departments").scrollIntoView({
behavior:"smooth"
});
}




