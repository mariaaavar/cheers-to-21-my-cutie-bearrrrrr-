// PAGE 2 → Go to page 3
function goToPage3() {
    const age = document.getElementById("age").value;

    if (!age) {
        alert("Please select an age!");
        return;
    }

    localStorage.setItem("userAge", age);
    window.location.href = "page3.html";
}

// WHEN PAGE 3 LOADS
document.addEventListener("DOMContentLoaded", () => {
    if (window.location.pathname.includes("page3.html")) {
        let age = localStorage.getItem("userAge");
        if (age) {
            document.getElementById("wishText").innerHTML =
                `Happy Birthday! 🎉<br>You are ${age} now ❤️`;
        }
        startChocoRain();
    }
});

// CHOCO RAIN
function startChocoRain() {
    for (let i = 0; i < 25; i++) {
        let choco = document.createElement("img");
        choco.src = "assets/choco.png";
        choco.className = "choco";
        choco.style.left = Math.random() * 100 + "vw";
        choco.style.animationDuration = (Math.random() * 2 + 3) + "s";
        choco.style.width = "50px";

        // fallback emoji if image fails
        choco.onerror = () => {
            choco.remove();
            let emoji = document.createElement("div");
            emoji.innerHTML = "🍫";
            emoji.className = "choco";
            emoji.style.left = Math.random() * 100 + "vw";
            emoji.style.fontSize = "40px";
            emoji.style.animationDuration = (Math.random() * 2 + 3) + "s";
            document.body.appendChild(emoji);
        };

        document.body.appendChild(choco);
    }
}