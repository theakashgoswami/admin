async function checkAdmin(){

const res = await fetch(
"https://api.agtechscript.in/api/auth/status",
{
credentials:'include',
headers:{
"X-Client-Host":window.location.host
}
});

const data = await res.json();

if(!data.authenticated || data.role !== "admin"){

window.location.href = "https://admin.agtechscript.in";

return;
}

document.getElementById("adminId").textContent = data.user_id;

}

checkAdmin();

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
async function logout(){

await fetch(
"https://api.agtechscript.in/api/auth/logout",
{
method:"POST",
credentials:"include"
});

window.location.href="https://agtechscript.in";
async function loadRecent(){

const res = await fetch(
"https://api.agtechscript.in/api/admin/recent-activity",
{
credentials:"include",
headers:{
"X-Client-Host":window.location.host
}
});

const data = await res.json();

if(!data.success) return;

let html = "";

data.quiz.forEach(q=>{
html += `
<div class="activity-item">
🧠 ${q.user_id} scored ${q.score}
<span>${q.created_at}</span>
</div>
`;
});

data.purchases.forEach(p=>{
html += `
<div class="activity-item">
💰 ${p.user_id} purchased ₹${p.amount}
<span>${p.created_at}</span>
</div>
`;
});

document.getElementById("recentActivity").innerHTML = html;

}

loadRecent();
}
loadDashboard();