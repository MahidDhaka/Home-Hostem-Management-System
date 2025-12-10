// script.js — lightweight mocks and DOM population
const notices = [
{id:1,title:'Year-end closure on Dec 31',text:'Office will be closed on Dec 31 for inventory.'},
{id:2,title:'Water supply maintenance',text:'Water supply will be intermittent on Dec 12, 9am-2pm.'},
{id:3,title:'Fire drill notice',text:'Mandatory fire drill on Jan 5 at 10:00 AM.'}
];


const rooms = [
{no:'A-101',type:'Single',status:'Occupied',rent:4500},
{no:'A-102',type:'Double',status:'Available',rent:3000},
{no:'B-201',type:'Single',status:'Maintenance',rent:5000}
];


document.addEventListener('DOMContentLoaded',()=>{
const nb = document.getElementById('noticeBoard');
if(nb){
notices.forEach(n=>{
const d = document.createElement('div'); d.className='notice';
d.innerHTML = `<strong>${n.title}</strong><div class='small' style='margin-top:6px'>${n.text}</div>`;
nb.appendChild(d);
});
}


const roomsTable = document.getElementById('roomsTable');
if(roomsTable){
rooms.forEach(r=>{
const tr = document.createElement('tr');
tr.innerHTML = `<td>${r.no}</td><td>${r.type}</td><td><span class='status ${r.status.toLowerCase()}'>${r.status}</span></td><td>৳${r.rent}</td>`;
roomsTable.appendChild(tr);
});
}


const roomsTableAdmin = document.getElementById('roomsTableAdmin');
if(roomsTableAdmin){
rooms.forEach(r=>{const tr=document.createElement('tr');tr.innerHTML=`<td>${r.no}</td><td>${r.type}</td><td><span class='status ${r.status.toLowerCase()}'>${r.status}</span></td><td>৳${r.rent}</td>`;roomsTableAdmin.appendChild(tr);});
}


const noticesList = document.getElementById('noticesList');
if(noticesList){
notices.forEach(n=>{const d=document.createElement('div');d.className='notice';d.innerHTML=`<strong>${n.title}</strong><div class='small' style='margin-top:6px'>${n.text}</div>`;noticesList.appendChild(d);});
}


const noticeListSmall = document.getElementById('noticeListSmall');
if(noticeListSmall){notices.slice(0,3).forEach(n=>{const d=document.createElement('div');d.className='small';d.style.marginBottom='8px';d.innerHTML=`<strong>${n.title}</strong><div class='small'>${n.text}</div>`;noticeListSmall.appendChild(d);});}


const tasksList = document.getElementById('tasksList');
if(tasksList){['Fix A-101 leaking tap','Check electricity meter B wing','Clean common room'].forEach(t=>{const li=document.createElement('li');li.textContent=t;tasksList.appendChild(li);});}


const myRoomInfo = document.getElementById('myRoomInfo');
if(myRoomInfo){myRoomInfo.textContent = 'Room: A-101 | Rent: ৳4,500 | Due: 2025-12-10';}


const loginForm = document.getElementById('loginForm');
if(loginForm){loginForm.addEventListener('submit',e=>{e.preventDefault();const role=document.getElementById('role').value; if(role==='admin') location.href='admin-dashboard.html'; if(role==='student') location.href='student-dashboard.html'; if(role==='staff') location.href='staff-dashboard.html';});}


const complaintForm = document.getElementById('complaintForm');
if(complaintForm){complaintForm.addEventListener('submit',e=>{e.preventDefault();alert('তোমার কমপ্লেইনটি সাবমিট করা হল (মক)');document.getElementById('complaintText').value='';});}
});