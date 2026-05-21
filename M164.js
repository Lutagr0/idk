// Beispiel-Daten (Simulation der Datenbank-Ergebnisse)
let workouts = [
    { id: 1, name: "Max Mustermann", exercise: "Bankdrücken", weight: 80, reps: 10 },
    { id: 2, name: "Anna Fitness", exercise: "Kniebeugen", weight: 60, reps: 12 }
];

// Funktion zum Rendern der Tabelle (CRUD: Read)
function renderTable(data = workouts) {
    const table = document.getElementById('memberTable');
    table.innerHTML = '';
    
    data.forEach(item => {
        const row = `
            <tr class="hover:bg-slate-50 transition-colors group">
                <td class="px-6 py-4 font-medium text-slate-800">${item.name}</td>
                <td class="px-6 py-4 text-slate-600">${item.exercise}</td>
                <td class="px-6 py-4">
                    <span class="bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm font-bold">${item.weight} kg</span>
                    <span class="text-slate-400 mx-1">x</span>
                    <span class="text-slate-600 font-semibold">${item.reps}</span>
                </td>
                <td class="px-6 py-4">
                    <button onclick="deleteWorkout(${item.id})" class="text-red-400 hover:text-red-600 font-medium text-sm transition-colors opacity-0 group-hover:opacity-100">Löschen</button>
                </td>
            </tr>
        `;
        table.innerHTML += row;
    });
    document.getElementById('counter').innerText = `${data.length} Einträge`;
}

// Neues Training hinzufügen (CRUD: Create)
document.getElementById('workoutForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const newEntry = {
        id: Date.now(),
        name: document.getElementById('memberName').value,
        exercise: document.getElementById('exercise').value,
        weight: document.getElementById('weight').value,
        reps: document.getElementById('reps').value
    };
    workouts.unshift(newEntry);
    renderTable();
    e.target.reset();
});

// Training löschen (CRUD: Delete)
function deleteWorkout(id) {
    workouts = workouts.filter(w => w.id !== id);
    renderTable();
}

// Suchfunktion (Requirement: Suchfunktion)
function searchMember() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const filtered = workouts.filter(w => w.name.toLowerCase().includes(query));
    renderTable(filtered);
}

// Initialer Aufruf
renderTable();