document.getElementById('sendMessage').onclick = sendMessage;
window.onload = connect;

function connect(){
    var socket = new SockJS('/chat');

    stompClient = Stomp.over(socket);
    stompClient.connect({}, function (frame) {
        setConnected(true);
        stompClient.subscribe('/topic/messages', function (message) {
            showMessage(JSON.parse(message.body));
        });
    });
}

function setConnected(connected){
    document.getElementById('sendMessage').disabled = !connected;
    var iconConnected = document.getElementById('iconConnected');

    var color = connected ? "green" : "red";
    iconConnected.style.color = color;
}

function sendMessage(){
    var sender = document.getElementById('senderInput').value;
    var content = document.getElementById('messageInput').value; 
    
    var chatMessage = {
        sender: sender,
        content: content
    }

    stompClient.send("/app/sendMessage", {}, JSON.stringify(chatMessage));

    document.getElementById('messageInput').value = "";        
}

function showMessage(message){
    var chat = document.getElementById('chat');
    var messageElement = document.createElement('div');

    messageElement.innerHTML = '<span class="fw-bold">' + message.sender + '</span>: ' + message.content;

    chat.appendChild(messageElement);
    chat.scrollTop = chat.scrollHeight;
}