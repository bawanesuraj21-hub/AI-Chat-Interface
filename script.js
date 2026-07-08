    document.addEventListener(
"DOMContentLoaded",
()=>{

    autoResize();

    loadChats();

    initializeVoice();

    initializeUpload();

    console.log(
    "AI Chat Ready 🚀"
    );

});


    const chatWrapper = document.getElementById("chatWrapper");  
  
    chatWrapper.addEventListener("mousemove", (e) => {  
        const rect = chatWrapper.getBoundingClientRect();  
        
        const x = e.clientX - rect.left;  
        const y = e.clientY - rect.top;  
        
        chatWrapper.style.setProperty("--x", `${x}px`);  
        chatWrapper.style.setProperty("--y", `${y}px`);  
    });  
   
   const historyBox =
document.getElementById(
"chatHistory"
);

const newChatBtn =
document.getElementById(
"newChatBtn"
);


newChatBtn.addEventListener(
"click",
()=>{

chatBox.innerHTML=`

<div class="bot-message">

Hello Suraj 👋

</div>

`;

});


function renderHistory(){

historyBox.innerHTML="";

let chats =
JSON.parse(
localStorage.getItem(
"aiChats"
)
) || [];

chats.reverse().forEach(
chat=>{

const item =
document.createElement(
"div"
);

item.className=
"history-item";

item.innerText=
chat.text.substring(
0,
25
);

historyBox.appendChild(
item
);

});

}


const menuBtn =
document.getElementById(
"menuBtn"
);

const sidebar =
document.querySelector(
".sidebar"
);

menuBtn.addEventListener(
"click",
() => {

sidebar.classList.toggle(
"active"
);

});


document.addEventListener(
"click",
(e)=>{

if(
!sidebar.contains(
e.target
)
&&
!menuBtn.contains(
e.target
)
){

sidebar.classList.remove(
"active"
);

}

});


const clearHistoryBtn =
document.getElementById(
"clearHistoryBtn"
);

clearHistoryBtn.addEventListener(
"click",
()=>{

const confirmDelete =
confirm(
"Delete all chats?"
);

if(confirmDelete){

localStorage.removeItem(
"aiChats"
);

historyBox.innerHTML="";

chatBox.innerHTML=`

<div class="bot-message">
History Cleared ✅
</div>

`;

}

});

const dropdown = document.querySelector(".dropdown");
const btn = document.querySelector(".dropdown-btn");
const selected = document.getElementById("selectedText");
const options = document.querySelectorAll(".dropdown-menu div");

btn.addEventListener("click", function () {
    dropdown.classList.toggle("active");
});

options.forEach(option => {
    option.addEventListener("click", function () {
        selected.textContent = this.textContent;

        options.forEach(item => item.classList.remove("selected"));
        this.classList.add("selected");

        dropdown.classList.remove("active");
    });
});

window.addEventListener("click", function(e){
    if(!dropdown.contains(e.target)){
        dropdown.classList.remove("active");
    }
});

const sendIcon = document.getElementById("sendBtn").querySelector("img");

sendIcon.parentElement.addEventListener("mouseenter", () => {
    sendIcon.src = "assets/send2.svg";
});

sendIcon.parentElement.addEventListener("mouseleave", () => {
    sendIcon.src = "assets/send.svg";
});