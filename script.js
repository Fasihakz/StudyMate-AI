function startLearning() {
    window.location.href = "dashboard.html";
}

function showFeatures() {
    document.getElementById("features").scrollIntoView({
        behavior: "smooth"
    });
}
// StudyMate AI - Service Worker Registration

if ("serviceWorker" in navigator) {
    window.addEventListener("load", function() {

        navigator.serviceWorker.register("./sw.js")
            .then(function() {
                console.log("StudyMate AI is ready!");
            })
            .catch(function(error) {
                console.log("Service Worker Error:", error);
            });

    });
}