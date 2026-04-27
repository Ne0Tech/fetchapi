/* ── Warm-Up Data ── */
const roster = [
    {name: "Amara Johnson", gpa: 3.8},
    {name: "Devon Carter",  gpa: 3.2},
    {name: "Sofia Reyes",   gpa: 3.9},
    {name: "Marcus Lee",    gpa: 2.7},
    {name: "Priya Patel",   gpa: 4.0},
    {name: "Tyler Brooks",  gpa: 3.5},
    {name: "Leila Hassan",  gpa: 3.6},
    {name: "Caleb Wright",  gpa: 2.9}
];

// ── TODO 1 ──────────────────────────────────────
// Select #warmup-btn and add a 'click' listener.
// Use .filter() to find students with gpa >= 3.5.
// Update #warmup-result with the count.
// ────────────────────────────────────────────────
const warmupBtn    = document.querySelector('#warmup-btn');
const warmupResult = document.querySelector('#warmup-result');

warmupBtn.addEventListener('click', () => {
    const highAchievers = roster.filter(s => s.gpa >= 3.5);
    warmupResult.textContent = `${highAchievers.length} students with GPA ≥ 3.5`;
});


// ── TODO 2 ──────────────────────────────────────
// Select #warmup-search and add an 'input' listener.
// Filter roster where name.toLowerCase().includes(term).
// Show: "X students match '[term]'"
// ────────────────────────────────────────────────
const warmupSearch = document.querySelector('#warmup-search');

warmupSearch.addEventListener('input', () => {
    const term = warmupSearch.value.toLowerCase();
    const matches = roster.filter(s => s.name.toLowerCase().includes(term));
    warmupResult.textContent = `${matches.length} students match "${warmupSearch.value}"`;
});


// ── TODO 3 ──────────────────────────────────────
// Two key differences between JSON and a JS object:
//   1. In JSON, ALL keys must be in double quotes ("name").
//      In a JS object, keys can be unquoted identifiers.
//   2. JSON values can only be strings, numbers, booleans,
//      null, arrays, or objects — no functions, no undefined,
//      no trailing commas, and no comments allowed.
// ────────────────────────────────────────────────


// ── TODO 4 ──────────────────────────────────────
// Completed fetch() syntax (blanks filled in):
//
// fetch("https://jsonplaceholder.typicode.com/users")
//   .then(response => response.json())
//   .then(data => { console.log(data); })
//   .catch(err  => { console.error("Error:", err); });
// ────────────────────────────────────────────────


// ── TODO 5 ──────────────────────────────────────
// Promise state labels:
//   a) fetch() was just called, server hasn't responded yet
//      State: pending
//   b) The server returned data and .then() ran
//      State: fulfilled
//   c) The URL was wrong, no response came back
//      State: rejected
// ────────────────────────────────────────────────


// ── TODO 6 ──────────────────────────────────────
// First fetch() call — check DevTools console for output.
// ────────────────────────────────────────────────
fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(data => console.log(data));


// ── Shared references ───────────────────────────
const fetchBtn     = document.querySelector('#fetch-btn');
const fetchSelect  = document.querySelector('#fetch-select');
const fetchStatus  = document.querySelector('#fetch-status');
const userGrid     = document.querySelector('#user-grid');
const jsonViewer   = document.querySelector('#json-viewer');
const jsonToggle   = document.querySelector('#json-toggle');
const errorDisplay = document.querySelector('#error-display');


// ── TODO 13 helper — render different fields per endpoint ──
function buildCards(data, endpoint) {
    let html = '';

    if (endpoint === '/users') {
        data.forEach(user => {
            html += `
            <div class="user-card">
                <div class="uc-name">${user.name}</div>
                <div class="uc-email">${user.email}</div>
            </div>`;
        });

    } else if (endpoint === '/posts') {
        data.forEach(post => {
            html += `
            <div class="user-card">
                <div class="uc-name">${post.title.slice(0, 50)}</div>
                <div class="uc-email">${post.body.slice(0, 80)}…</div>
            </div>`;
        });

    } else if (endpoint === '/todos') {
        data.forEach(todo => {
            html += `
            <div class="user-card">
                <div class="uc-name">${todo.title}</div>
                <div class="uc-email">${todo.completed ? '✓ done' : '○ pending'}</div>
            </div>`;
        });
    }

    return html;
}


// ── TODOs 7–13 ──────────────────────────────────
fetchBtn.addEventListener('click', () => {

    // TODO 7 — set status to "Loading..." before fetch starts
    fetchStatus.textContent = 'Loading...';
    fetchStatus.style.color = '';

    // TODO 12 — read dropdown instead of hardcoding "/users"
    const endpoint = fetchSelect.value;
    const url = 'https://jsonplaceholder.typicode.com' + endpoint;

    // Clear previous errors
    errorDisplay.classList.remove('open');
    errorDisplay.textContent = '';

    fetch(url)
        .then(res => res.json())
        .then(data => {

            // TODO 8 — update status with count
            fetchStatus.textContent = `Loaded ${data.length} ${endpoint.slice(1)}`;

            // TODO 13 — render different card content per endpoint
            userGrid.innerHTML = buildCards(data, endpoint);

            // TODO 9 — show raw JSON in the viewer
            jsonViewer.textContent = JSON.stringify(data, null, 2);
            jsonViewer.classList.add('open');
            jsonToggle.classList.add('open');
            jsonToggle.textContent = '▴ hide raw JSON';
        })

        // TODO 10 — handle errors
        .catch(err => {
            fetchStatus.textContent = 'Error: ' + err.message;
            fetchStatus.style.color = '#f07178';
            errorDisplay.classList.add('open');
            errorDisplay.textContent = err.message;
        });
});

// TODO 11 — to test: temporarily change the URL above to
// "https://fake.invalid/users", click Fetch, confirm the
// error message appears, then restore the real URL.


// ── TODO 14 (BONUS) — fetch a single user by ID ─
// Inject bonus UI into the output panel dynamically.
const bonusCard = document.createElement('div');
bonusCard.className = 'out-card';
bonusCard.innerHTML = `
    <div class="out-card-header">
        <div class="out-dot fetch"></div>
        Bonus · Fetch Single User by ID
    </div>
    <div class="out-card-body">
        <div class="fetch-row">
            <input id="user-id-input" type="number" min="1" max="10" value="1"
                   style="width:80px; padding:6px 10px; border-radius:6px;
                          border:1px solid var(--border); background:var(--surface2);
                          color:var(--text); font-size:13px; font-family:'DM Sans',sans-serif;">
            <button id="user-id-btn" class="fetch-btn">▶ Fetch User</button>
        </div>
        <div id="single-user-result"></div>
    </div>`;
document.querySelector('.output-panel').appendChild(bonusCard);

document.querySelector('#user-id-btn').addEventListener('click', () => {
    const id     = document.querySelector('#user-id-input').value;
    const result = document.querySelector('#single-user-result');
    result.innerHTML = '<span class="empty-hint">// Loading...</span>';

    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
        .then(res => res.json())
        .then(user => {
            result.innerHTML = `
                <div class="user-card" style="grid-column:1/-1">
                    <div class="uc-name">${user.name}</div>
                    <div class="uc-email">${user.email}</div>
                    <div class="uc-email">📞 ${user.phone}</div>
                    <div class="uc-email">🌐 ${user.website}</div>
                    <span class="uc-company">${user.company.name}</span>
                </div>`;
        })
        .catch(err => {
            result.innerHTML = `<span style="color:#f07178;font-size:12px;
                font-family:'Fira Code',monospace">Error: ${err.message}</span>`;
        });
});


/* ── JSON toggle (wired for you) ── */
document.querySelector('#json-toggle').addEventListener('click', () => {
    const viewer = document.querySelector('#json-viewer');
    const toggle = document.querySelector('#json-toggle');
    viewer.classList.toggle('open');
    toggle.textContent = viewer.classList.contains('open')
        ? '▴ hide raw JSON'
        : '▾ show raw JSON';
});