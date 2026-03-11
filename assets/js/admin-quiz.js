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
window.location.href="/";
}

}

checkAdmin();


// add question

document.getElementById("quizForm").addEventListener("submit",async(e)=>{

e.preventDefault();

const payload = {

question:document.getElementById("question").value,

option_a:document.getElementById("option_a").value,
option_b:document.getElementById("option_b").value,
option_c:document.getElementById("option_c").value,
option_d:document.getElementById("option_d").value,

correct_option:document.getElementById("correct_option").value,

prepare_link:document.getElementById("prepare_link").value

};


const res = await fetch(
"https://api.agtechscript.in/api/admin/add-question",
{
method:"POST",
credentials:"include",
headers:{
"Content-Type":"application/json",
"X-Client-Host":window.location.host
},
body:JSON.stringify(payload)
});

const data = await res.json();

if(data.success){

alert("Question added");

document.getElementById("quizForm").reset();

}else{

alert(data.error);

}

});
async function loadQuestions(){

const res = await fetch(
"https://api.agtechscript.in/api/admin/questions",
{
credentials:"include",
headers:{
"X-Client-Host":window.location.host
}
});

const data = await res.json();

if(!data.success) return;

let html="";

data.questions.forEach(q=>{

html += `
<tr>

<td>${q.qid}</td>

<td>${q.question}</td>

<td>${q.correct_option}</td>

<td>

<button onclick="editQuestion(${q.qid})">
Edit
</button>

<button onclick="deleteQuestion(${q.qid})">
Delete
</button>

</td>

</tr>
`;

});

document.getElementById("quizTable").innerHTML = html;

}

loadQuestions();
async function deleteQuestion(id){

if(!confirm("Delete question?")) return;

await fetch(
"https://api.agtechscript.in/api/admin/delete-question",
{
method:"POST",
credentials:"include",
headers:{
"Content-Type":"application/json",
"X-Client-Host":window.location.host
},
body:JSON.stringify({qid:id})
});

loadQuestions();

}
async function editQuestion(id){

const newQuestion = prompt("Enter updated question");

if(!newQuestion) return;

await fetch(
"https://api.agtechscript.in/api/admin/update-question",
{
method:"POST",
credentials:"include",
headers:{
"Content-Type":"application/json",
"X-Client-Host":window.location.host
},
body:JSON.stringify({
qid:id,
question:newQuestion
})
});

loadQuestions();

}