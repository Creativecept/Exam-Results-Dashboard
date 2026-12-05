// Subject dataset
const subjects = [
  {
    "name": "Data Structures & Algorithms",
    "code": "CS-301",
    "assignments": 92,
    "midterm": 95,
    "final": 96,
    "participation": 90,
    "score": 94,
    "grade": "A+",
    "credits": 4,
    "gp": 4.0,
    "theme": "blue",
    "icon": "💾",
    "status": "Excellent"
  },
  {
    "name": "Web Development",
    "code": "CS-285",
    "assignments": 88,
    "midterm": 90,
    "final": 89,
    "participation": 92,
    "score": 89,
    "grade": "A",
    "credits": 3,
    "gp": 4.0,
    "theme": "purple",
    "icon": "🌐",
    "status": "Very Good"
  },
  {
    "name": "Object-Oriented Programming",
    "code": "CS-250",
    "assignments": 85,
    "midterm": 88,
    "final": 89,
    "participation": 86,
    "score": 87,
    "grade": "A-",
    "credits": 3,
    "gp": 3.7,
    "theme": "emerald",
    "icon": "💻",
    "status": "Very Good"
  },
  {
    "name": "Computer Architecture",
    "code": "CS-310",
    "assignments": 80,
    "midterm": 84,
    "final": 83,
    "participation": 78,
    "score": 82,
    "grade": "B+",
    "credits": 3,
    "gp": 3.3,
    "theme": "indigo",
    "icon": "🖥️",
    "status": "Good"
  },
  {
    "name": "Discrete Mathematics",
    "code": "MATH-220",
    "assignments": 78,
    "midterm": 82,
    "final": 84,
    "participation": 80,
    "score": 81,
    "grade": "B+",
    "credits": 3,
    "gp": 3.3,
    "theme": "amber",
    "icon": "🔢",
    "status": "Good"
  },
  {
    "name": "Technical Writing",
    "code": "ENG-215",
    "assignments": 80,
    "midterm": 77,
    "final": 79,
    "participation": 82,
    "score": 79,
    "grade": "B",
    "credits": 2,
    "gp": 3.0,
    "theme": "rose",
    "icon": "📝",
    "status": "Good"
  }
];

// DOM and reusable helpers
const $ = id => document.getElementById(id);

const gradeClass = grade =>
  grade.startsWith('A') ? 'badge-grade-a' : 'badge-grade-b';

const badge = grade =>
  `<span class="badge ${gradeClass(grade)}">${grade}</span>`;

const scoreClass = score =>
  score >= 90 ? 'score-green' : score >= 80 ? 'score-blue' : 'score-amber';

const scoreCell = score =>
  `<td class="center ${scoreClass(score)}">${score}%</td>`;

// Reusable subject card
function subjectCard(s) {
  const stats = [
    ['Score', s.score + '%'],
    ['Credits', s.credits],
    ['Status', s.status]
  ];

  return `
    <article class="subject-card ${s.theme}">
      <div class="subject-header">
        <div class="subject-icon ${s.theme}" aria-hidden="true">${s.icon}</div>
        ${badge(s.grade)}
      </div>
      <h4 class="subject-name">${s.name}</h4>
      <p class="subject-code">${s.code}</p>
      <div class="subject-stats">
        ${stats.map(([label, value]) => `
          <div class="subject-stat">
            <div class="label">${label}</div>
            <div class="value">${value}</div>
          </div>
        `).join('')}
      </div>
    </article>
  `;
}

// Reusable results table row
function resultRow(s) {
  const assessments = [s.assignments, s.midterm, s.final, s.participation];

  return `
    <tr>
      <th scope="row" class="subject-name-cell">${s.name}</th>
      <td class="subject-code-cell">${s.code}</td>
      ${assessments.map(scoreCell).join('')}
      <td class="center">
        <div class="progress-wrapper">
          <span class="${scoreClass(s.score)}">${s.score}%</span>
          <progress max="100" value="${s.score}" aria-label="${s.name} overall score"></progress>
        </div>
      </td>
      <td class="center">${badge(s.grade)}</td>
      <td class="center">${s.credits}</td>
      <td class="center">${s.gp.toFixed(1)}</td>
    </tr>
  `;
}

// Academic calculations
function metrics(list) {
  const credits = list.reduce((a, s) => a + s.credits, 0);

  return {
    credits,
    average: credits ? list.reduce((a, s) => a + s.score * s.credits, 0) / credits : 0,
    gpa: credits ? list.reduce((a, s) => a + s.gp * s.credits, 0) / credits : 0
  };
}

// Search, filtering and sorting
function getVisible() {
  const q = $('search').value.trim().toLowerCase();
  const grade = $('grade').value;

  const list = subjects.filter(s =>
    (s.name + ' ' + s.code).toLowerCase().includes(q) &&
    (!grade || s.grade === grade)
  );

  const sorts = {
    high: (a, b) => b.score - a.score,
    low: (a, b) => a.score - b.score,
    name: (a, b) => a.name.localeCompare(b.name),
    credits: (a, b) => b.credits - a.credits
  };

  if (sorts[$('sort').value]) {
    list.sort(sorts[$('sort').value]);
  }

  return list;
}

// Dashboard rendering
function render() {
  const list = getVisible();
  const m = metrics(list);
  const all = metrics(subjects);

  $('subjects').innerHTML = list.map(subjectCard).join('') ||
    '<p class="empty">No subjects match your filters.</p>';
  $('results').innerHTML = list.map(resultRow).join('') ||
    '<tr><td colspan="10">No matching results.</td></tr>';
  $('result-count').textContent = `Showing ${list.length} of ${subjects.length} subjects`;

  $('totals').innerHTML = list.length ? `
    <tr class="total-row">
      <td colspan="6">${list.length === subjects.length ? 'Total' : 'Filtered total'} / Weighted Average</td>
      <td class="center">${m.average.toFixed(1)}%</td>
      <td class="center"><span class="badge badge-gpa">GPA</span></td>
      <td class="center">${m.credits}</td>
      <td class="center">${m.gpa.toFixed(2)}</td>
    </tr>
  ` : '';

  $('gpa').textContent = all.gpa.toFixed(2);
  $('credits').textContent = all.credits;
  $('average').textContent = all.average.toFixed(1) + '%';

  const highest = subjects.reduce((a, b) => a.score > b.score ? a : b);
  $('highest').textContent = highest.grade;
  $('highest-name').textContent = ' ' + highest.name;
  $('passed').textContent = subjects.filter(s => s.gp > 0).length;
  $('subject-count').textContent = ` / ${subjects.length} subjects`;
}

// Filter initialization and events
for (const grade of [...new Set(subjects.map(s => s.grade))]) {
  $('grade').add(new Option(grade, grade));
}

$('search').addEventListener('input', render);

for (const id of ['grade', 'sort']) {
  $(id).addEventListener('change', render);
}

$('reset').addEventListener('click', () => {
  $('search').value = '';
  $('grade').value = '';
  $('sort').value = 'original';
  render();
});

// Theme management
function theme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  $('theme').textContent = dark ? 'Light mode' : 'Dark mode';
  $('theme').setAttribute('aria-pressed', String(dark));
}

try {
  theme(localStorage.getItem('dashboard-theme') === 'dark');
} catch {
  theme(false);
}

$('theme').addEventListener('click', () => {
  const dark = document.documentElement.dataset.theme !== 'dark';
  theme(dark);

  try {
    localStorage.setItem('dashboard-theme', dark ? 'dark' : 'light');
  } catch {
    // The theme still works when local storage is unavailable.
  }
});

// Print and CSV export
$('print').addEventListener('click', () => window.print());

$('export').addEventListener('click', () => {
  const list = getVisible();
  const fields = [
    'name', 'code', 'assignments', 'midterm', 'final',
    'participation', 'score', 'grade', 'credits', 'gp'
  ];
  const quote = v => '"' + String(v).replaceAll('"', '""') + '"';
  const csv = [
    fields.join(','),
    ...list.map(s => fields.map(k => quote(s[k])).join(','))
  ].join('\r\n');

  const url = URL.createObjectURL(new Blob([csv], {
    type: 'text/csv;charset=utf-8'
  }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'exam-results.csv';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

// Initial render
render();
