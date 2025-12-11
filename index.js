$(function () {
    let colors = ["red", "blue", "green", "yellow", "purple", "orange"];
    let level = 0;
    let score = 0;
    let timer;
    let timeLeft;          // FIXED: you wrote timeleft earlier
    let targetColor;
    let boxColor;

    function newLevel() {

        // Increase level
        level++;
        $("#level").text(level);

        // Time calculation
        timeLeft = 4 - Math.min(level * 0.3, 2.5);
        $("#time").text(timeLeft.toFixed(1));

        // Pick target color
        targetColor = colors[Math.floor(Math.random() * colors.length)];
        $("#msg").text("Click ONLY if color = " + targetColor.toUpperCase());

        // Decide box color
        if (Math.random() < 0.5) {
            boxColor = targetColor;
        } else {
            boxColor = colors.filter(c => c !== targetColor)[
                Math.floor(Math.random() * (colors.length - 1))
            ];
        }

        // Show box
        $("#box").css("background", boxColor).hide().fadeIn();

        // Box click
        $("#box").off().click(function () {

            if (boxColor === targetColor) {
                score++;
                $("#score").text(score);
                $("#msg").text("✅ Correct! NEXT LEVEL!");
                $(this).slideUp();
                clearInterval(timer);
                setTimeout(newLevel, 700);

            } else {
                $("#msg").text("❌ Wrong Color! Game OVER.");
                $("#box").fadeOut();
                clearInterval(timer);
            }
        });

        // Timer
        timer = setInterval(() => {
            timeLeft -= 0.1;
            $("#time").text(timeLeft.toFixed(1));

            if (timeLeft <= 0) {
                clearInterval(timer);
                $("#msg").text("⏳ Time up! GAME OVER!");
                $("#box").fadeOut();
            }
        }, 100);   // FIXED: Missing interval time
    }

    // START BUTTON
    $("#start").click(function () {
        level = 0;
        score = 0;
        $("#score").text(0);
        $("#msg").text("GET READY...");
        $(this).html("Restart");

        setTimeout(newLevel, 600);
    });

});