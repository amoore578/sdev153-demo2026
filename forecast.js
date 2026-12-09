window.addEventListener("DOMContentLoaded", function() {
    document.getElementById("submitWeather").addEventListener("click", function() {
        let zip = document.getElementById("zip").value;
        let xhr = new XMLHttpRequest();
        xhr.responseType = "json";
        xhr.addEventListener("load", function() {
            let html = "";
            if (this.status === 200) {
                if (this.response.success) {
                    html = this.response.forecast[0].desc;
                } else {
                    html = "Could not find forecast for that ZIP code";
                }
            } else {
                html = "Error loading forecast";
            }
            document.getElementById("forecast").innerHTML = html;
        });
        xhr.open("GET", `https://wp.zybooks.com/weather.php?zip=${zip}`);
        xhr.send();
    });
});