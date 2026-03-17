var stompClient=null



function sendMessage(){


    let jsonOb={
        name:localStorage.getItem("name"),
        content:$("#message-value").val()
    }

    stompClient.send("/app/message",{},JSON.stringify(jsonOb));

    $("#message-value").val("");




}



function connect()
{

    let socket=new SockJS("/server1")

    stompClient=Stomp.over(socket)

    stompClient.connect({},function(frame){

        console.log("Connected : "+frame)

        $("#name-from").addClass('d-none')
        $("#chat-room").removeClass('d-none')


        //subscribe
        stompClient.subscribe("/topic/return-to",function(response){

            showMessage(JSON.parse(response.body))

        })



    })

}




function showMessage(message)
{

    $("#message-container-table").prepend(`<tr><td><b>${message.name} :</b> ${message.content}</td></tr>`)

}

function showJoinPopup(username) {
    // Create the popup element (assuming you're using jQuery)
    let popup = $(`<div class="join-popup"><b>${username} has joined the chat!</b></div>`);

    // Add some styling (optional)
    popup.css({
        "position": "fixed",
        "top": "10px",
        "right": "10px",
        "padding": "10px",
        "background-color": "#lightgreen",
        "border": "1px solid #ddd",
        "z-index": 10,
    });

    // Append the popup to the body and fade it out after a few seconds
    $("body").append(popup);
    popup.fadeIn(30).delay(70).fadeOut(300, function () {
        $(this).remove();
    });
}

// function removemessage(me)





$(document).ready((e)=>{


    $("#login").click(()=>{


        let name=$("#name-value").val()
        localStorage.setItem("name",name)
        $("#name-title").html(`Welcome, <b>${name}</b>`)
        connect();


    })

    $("#name-value").keypress((event) => {
        if (event.which === 13 || event.key === "Enter") {
            $("#login").click();
        }
    });

    $("#send-btn").click(()=>{
        sendMessage()

    })

    $("#message-value").keypress((event) => {
        if (event.which === 13 || event.key === "Enter") {
            sendMessage();
        }
    });

    $("#logout").click(()=>{

        localStorage.removeItem("name")
        if(stompClient!==null)
        {
            stompClient.disconnect()

            $("#name-from").removeClass('d-none')
            $("#chat-room").addClass('d-none')
            console.log(stompClient)
        }

    })

})