        function updateClock() {
            let now = new Date();

            let hours = (now.getHours());
            let minutes = (now.getMinutes());
            let seconds = (now.getSeconds());

            
            document.getElementById('time').innerHTML  = `${hours}:${minutes}:${seconds}`;

        }

        updateClock();
        setInterval(updateClock, 1000);