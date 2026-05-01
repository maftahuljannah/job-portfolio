//Live date&time

function updateDateTime(){
    const now = new Date();
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'

    };
    const datetimeElement = document.getElementById('datetime');
    if(datetimeElement){
     datetimeElement.innerHTML = now.toLocaleDateString('en-US', options);
    }
}

setInterval(updateDateTime, 1000);
updateDateTime();