async function loadDashboard(){

const res = await fetch(
"https://api.agtechscript.in/api/admin/dashboard",
{
credentials:'include',
headers:{
"X-Client-Host":window.location.host
}
});

const data = await res.json();

if(!data.success) return;

document.getElementById("statUsers").textContent = data.users;
document.getElementById("statQuiz").textContent = data.quiz;
document.getElementById("statPurchases").textContent = data.purchases;
document.getElementById("statPoints").textContent = data.points;

}

loadDashboard();