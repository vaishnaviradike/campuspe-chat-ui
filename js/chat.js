$(document).ready(function () {

const responses = [
    "Nice!",
    "Interesting 🤔",
    "Tell me more!",
    "Great question!",
    "That's fascinating!",
    "I understand what you mean.",
    "Could you elaborate on that?",
    "That's a good point!",
    "I'm here to help! 💡",
    "What else would you like to know?",
    "That's an excellent observation!",
    "I see where you're coming from.",
    "Let me think about that... 🤔",
    "That's very insightful!",
    "I'm glad you asked that!",
    "That's something worth exploring!",
    "You make a great point there.",
    "That's quite intriguing!",
    "I appreciate you sharing that.",
    "That's definitely worth considering!",
    "That's really helpful information!",
    "I hadn't thought of it that way.",
    "That's a creative approach!",
    "You have a unique perspective!",
    "That's absolutely correct!",
    "I'm learning a lot from this conversation!",
    "That's a brilliant idea!",
    "You explained that perfectly!",
    "That's exactly what I was thinking!",
    "This is getting really interesting!",
    "You raise some valid concerns.",
    "That's a thoughtful response!",
    "I completely agree with you!",
    "That's a smart observation!",
    "You have excellent insights!",
    "That's a compelling argument!",
    "I'm impressed by your knowledge!",
    "That's a fresh take on the topic!",
    "You make everything so clear!",
    "That's incredibly well said!",
    "Wow, that's amazing!",
    "Let's rock this!",
    "You're a genius!",
    "This is epic!",
    "Totally blown away!",
    "You're on fire!",
    "Mind-blowing stuff!",
    "Let's make magic happen!",
    "You're crushing it!",
    "This is gold!",
    "Absolutely fantastic!",
    "You're unstoppable!",
    "Pure brilliance!",
    "Let's celebrate this!",
    "You're a star!",
    "What do you think about that?",
    "How does that make you feel?",
    "What inspired you to ask that?",
    "Can you tell me more about your thoughts?",
    "How can I help you further?",
    "What's your take on this?",
    "What would you like to explore next?",
    "How did you come to that conclusion?",
    "What are your goals here?",
    "Can you elaborate on that idea?",
    "What's the most important part for you?",
    "How has your experience been with this?",
    "What challenges are you facing?",
    "What's your next step?",
    "How can we make this better?",
    "That's interesting—can you share more details?",
    "I'd love to hear your thoughts on this!",
    "What else comes to mind?",
    "How did that experience shape your view?",
    "Can you give an example?",
    "That's a great point—what do you think next?",
    "I'm curious, how did you arrive at that?",
    "Tell me more about your perspective.",
    "What inspired you to think that way?",
    "How has this impacted you?",
    "What's your favorite part about it?",
    "Can you walk me through your reasoning?",
    "That's insightful—any other angles?",
    "What would you change if you could?",
    "I'm all ears for more!",
    "How does this fit into your bigger picture?",
    "What challenges have you faced with this?",
    "That's wonderful—share a story?",
    "What advice would you give?",
    "Let's explore this further—what if...?"
];

function generateReply(userText){
    let text = userText.toLowerCase();

    if(text.includes("hi") || text.includes("hello") || text.includes("hey")){
        return "Hello! How can I help you today?";
    }
    if(text.includes("help") || text.includes("support") || text.includes("assist")){
        return "Sure! Send me the details and I'll help you with it.";
    }
    if(text.includes("code") || text.includes("coding") || text.includes("program")){
        return "I can help with code tips, debugging, and programming ideas. What do you want to work on?";
    }
    if(text.includes("idea") || text.includes("ideas") || text.includes("suggest")){
        return "Need an idea? I can suggest a project, feature, or topic depending on what you need.";
    }
    if(text.includes("explain") || text.includes("what is") || text.includes("how to") || text.includes("why")){
        return "I can explain that. Tell me exactly what part you'd like me to clarify.";
    }
    if(text.includes("tip") || text.includes("tips") || text.includes("best practice")){
        return "A good tip is to keep things simple and clearly label each step you take.";
    }
    if(text.includes("bug") || text.includes("error") || text.includes("issue") || text.includes("problem")){
        return "Let's troubleshoot it. What behavior do you see and what did you expect?";
    }
    if(text.includes("thanks") || text.includes("thank you")){
        return "You're welcome! I'm here if you want to ask more.";
    }
    if(text.includes("bye") || text.includes("goodbye") || text.includes("see you")){
        return "Goodbye! Let me know if you want to chat again.";
    }

    return responses[Math.floor(Math.random()*responses.length)];
}

function getTime(){
    let d = new Date();
    return d.getHours()+":"+d.getMinutes();
}

function addMessage(text, sender){
    let cls = sender==="user"?"user":"ai";

    $("#chatBox").append(
        `<div class="message ${cls}">
            ${text}
            <div class="time">${getTime()}</div>
        </div>`
    );

    scroll();
}

function scroll(){
    $("#chatBox").scrollTop($("#chatBox")[0].scrollHeight);
}

function typeMessage(text){
    let i=0;
    let div=$('<div class="message ai"></div>');
    $("#chatBox").append(div);

    let int=setInterval(()=>{
        div.text(div.text()+text[i]);
        i++;
        scroll();
        if(i>=text.length) clearInterval(int);
    },30);
}

const conversations = {
    1: [
        { sender: "user", text: "Hey, can you explain how this chat works?" },
        { sender: "ai", text: "Sure! Click a conversation to load it, or start a new chat to begin fresh." }
    ],
    2: [
        { sender: "user", text: "Give me a coding tip." },
        { sender: "ai", text: "Always keep your code readable and add comments for complex logic." }
    ]
};

function loadConversation(id){
    const convo = conversations[id];
    if(!convo) return;
    $("#chatBox").empty();
    $("#welcome").hide();
    convo.forEach(msg => addMessage(msg.text, msg.sender));
}

function send(){
    let txt=$("#messageInput").val().trim();
    if(!txt) return;

    addMessage(txt,"user");
    $("#messageInput").val("");
    $("#sendBtn").prop("disabled",true);

    $("#welcome").hide();
    $("#typing").removeClass("d-none");

    setTimeout(()=>{
        $("#typing").addClass("d-none");
        typeMessage(generateReply(txt));
    },1200);
}

/* Events */
$("#sendBtn").click(send);

$("#messageInput").on("input",function(){
    $("#sendBtn").prop("disabled",!$(this).val().trim());
});

/* Auto resize */
$("#messageInput").on("input",function(){
    this.style.height="auto";
    this.style.height=this.scrollHeight+"px";
});

/* Enter send */
$("#messageInput").keypress(function(e){
    if(e.which===13 && !e.shiftKey){
        e.preventDefault();
        send();
    }
});

/* Suggestions */
$(".suggestion").click(function(){
    let suggestionText = $(this).text();
    $("#messageInput").val(suggestionText);
    $("#sendBtn").prop("disabled", false);
    // Automatically send the suggestion
    setTimeout(() => {
        send();
    }, 100);
});

/* Conversation history */
$(".history-item").click(function(){
    const convoId = $(this).data("id");
    loadConversation(convoId);
    $(".history-item").removeClass("active");
    $(this).addClass("active");
});

/* Dark mode */
$("#themeToggle").click(function(){
    $("body").toggleClass("dark");
});

/* Mobile sidebar */
$("#menuBtn").click(function(){
    $("#sidebar").toggleClass("active");
});

/* Export chat */
$("#exportBtn").click(function(){
    let text=$("#chatBox").text();
    let blob=new Blob([text],{type:"text/plain"});
    let a=document.createElement("a");
    a.href=URL.createObjectURL(blob);
    a.download="chat.txt";
    a.click();
});

/* New Chat */
$("#newChatBtn").click(function(){
    $("#chatBox").empty();
    $("#welcome").show();
    $("#messageInput").val("");
    $("#sendBtn").prop("disabled", true);
});

});