let savedPass = localStorage.getItem("diaryPass");
let selectedPhoto = "";

if(!savedPass){
  document.getElementById("lockText").innerText = "Pehli vel ahes, Navin Password banav";
}

function unlock(){
  let pass = document.getElementById("password").value;
  if(!pass){
    document.getElementById("error").innerText = "Password tak na!";
    return;
  }
  if(!savedPass){
    localStorage.setItem("diaryPass", pass);
    savedPass = pass;
    openDiary();
  } else if(pass === savedPass){
    openDiary();
  } else {
    document.getElementById("error").innerText = "Chukicha Password!";
  }
}

function openDiary(){
  document.getElementById("lockScreen").style.display = "none";
  document.getElementById("diaryScreen").style.display = "block";
  document.getElementById("date").valueAsDate = new Date();
  showEntries();
  window.scrollTo(0,0);
}

function lock(){
  location.reload();
}

function openChangeBox(){
  document.getElementById("changeBox").style.display = "block";
}
function closeChangeBox(){
  document.getElementById("changeBox").style.display = "none";
}

function saveNewPassword(){
  let oldPass = document.getElementById("oldPass").value;
  let newPass = document.getElementById("newPass").value;
  let msg = document.getElementById("passMsg");

  if(oldPass !== savedPass){
    msg.innerText = "Juna password chukicha ahe!";
    msg.style.color = "red";
    return;
  }
  if(!newPass){
    msg.innerText = "Navin password tak na!";
    msg.style.color = "red";
    return;
  }
  localStorage.setItem("diaryPass", newPass);
  savedPass = newPass;
  msg.innerText = "Password badalala ❤️";
  msg.style.color = "green";
  document.getElementById("oldPass").value = "";
  document.getElementById("newPass").value = "";
}

document.getElementById("photoInput").addEventListener("change", function(e){
  let file = e.target.files[0];
  if(!file) return;
  let reader = new FileReader();
  reader.onload = function(){
    selectedPhoto = reader.result;
    let preview = document.getElementById("preview");
    preview.src = selectedPhoto;
    preview.style.display = "block";
  };
  reader.readAsDataURL(file);
});

function saveDiary(){
  let date = document.getElementById("date").value;
  let text = document.getElementById("diaryText").value;
  if(!date || !text){
    alert("Date ani lihilela pahije!");
    return;
  }
  let entries = JSON.parse(localStorage.getItem("entries") || "[]");
  entries.unshift({date:date, text:text, photo:selectedPhoto});
  localStorage.setItem("entries", JSON.stringify(entries));

  document.getElementById("diaryText").value = "";
  document.getElementById("preview").style.display = "none";
  document.getElementById("photoInput").value = "";
  selectedPhoto = "";
  document.getElementById("savedMsg").innerText = "Save zala ❤️";
  showEntries();
}

function showEntries(){
  let entries = JSON.parse(localStorage.getItem("entries") || "[]");
  let list = document.getElementById("entryList");
  list.innerHTML = "";
  entries.forEach((e,i)=>{
    let photoHtml = e.photo ? `<img src="${e.photo}">` : "";
    list.innerHTML += `
      <div class="entry">
        <b>${e.date}</b><br>
        ${e.text}
        ${photoHtml}<br>
        <button onclick="viewEntry(${i})">Vach</button>
        <button onclick="deleteEntry(${i})" style="background:red">Delete</button>
      </div>`;
  });
}

function viewEntry(i){
  let entries = JSON.parse(localStorage.getItem("entries") || "[]");
  document.getElementById("date").value = entries[i].date;
  document.getElementById("diaryText").value = entries[i].text;
  if(entries[i].photo){
    document.getElementById("preview").src = entries[i].photo;
    document.getElementById("preview").style.display = "block";
    selectedPhoto = entries[i].photo;
  }
  window.scrollTo({top:0, behavior:"smooth"});
}

function deleteEntry(i){
  if(confirm("Hi entry delete karu ka?")){
    let entries = JSON.parse(localStorage.getItem("entries") || "[]");
    entries.splice(i,1);
    localStorage.setItem("entries", JSON.stringify(entries));
    showEntries();
  }
}