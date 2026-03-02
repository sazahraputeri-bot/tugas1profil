var VideoAku = document.getElementById("videoku");

function tekanPause() {
    if (VideoAku.paused) {
        VideoAku.play();
    } else {
        VideoAku.pause();
    }
}