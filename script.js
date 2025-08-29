let counter = 0;

function updateCounter(change) {
    counter += change;
    document.getElementById('counter').textContent = counter;
}

function showLayer(layer) {
    const info = document.getElementById('layer-info');
    const descriptions = {
        frontend: 'Front-End: Involves building user interfaces with HTML, CSS, and JavaScript. Frameworks like Bootstrap enhance design efficiency.',
        backend: 'Back-End: Manages server-side logic, databases, and APIs using technologies like Node.js, Python, or MySQL.',
        devops: 'DevOps: Focuses on deployment, hosting, and CI/CD pipelines using tools like Docker, AWS, or Git.'
    };
    info.innerHTML = `<p>${descriptions[layer]}</p>`;
}

function addTodo() {
    const input = document.getElementById('todo-input');
    const list = document.getElementById('todo-list');
    if (input.value.trim() !== '') {
        const li = document.createElement('li');
        li.className = 'list-group-item';
        li.textContent = input.value;
        list.appendChild(li);
        input.value = '';
    }
}