
function meme() {
       const messages = [
        "😂 get ready get ready!",
        "🔥 wait,ulikuwepo?!",
        "😎 nguo moja ni 10 bob mbili ni 30...kwa kizungu tunasema ,help out dear friend!",
        "💫 what is dark humor blind man being told -you see that man over there he plays the guitar! ",
        "🎉 why is black the most liked theme?light attracts bugs "
    ];

        const randomMessage = messages[Math.floor(Math.random() * messages.length)];

   
    alert(randomMessage);

    const div = document.querySelector(".div");
    div.style.backgroundColor = getRandomColor();

    
    div.style.transform = "scale(1.1)";
    setTimeout(() => {
        div.style.transform = "scale(1)";
    }, 300);
}


function getRandomColor() {
    const colors = ["#ff4d4d", "#4da6ff", "#33cc33", "#ff9933", "#cc33ff", "#00b3b3"];
    return colors[Math.floor(Math.random() * colors.length)];
}