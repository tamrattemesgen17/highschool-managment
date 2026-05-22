/* ===== DATA ===== */
const students = [
  { id:'S001', name:'Amara Tesfaye',   grade:'Grade 12', gpa:3.8, status:'active',   math:92, english:88, science:91, history:85 },
  { id:'S002', name:'Kebede Alemu',    grade:'Grade 11', gpa:3.2, status:'active',   math:79, english:81, science:76, history:83 },
  { id:'S003', name:'Hana Girma',      grade:'Grade 10', gpa:3.6, status:'active',   math:88, english:90, science:87, history:82 },
  { id:'S004', name:'Dawit Bekele',    grade:'Grade 9',  gpa:2.8, status:'inactive', math:68, english:72, science:70, history:65 },
  { id:'S005', name:'Marta Hailu',     grade:'Grade 12', gpa:4.0, status:'active',   math:98, english:96, science:97, history:94 },
  { id:'S006', name:'Solomon Tadesse', grade:'Grade 11', gpa:3.0, status:'warning',  math:74, english:76, science:71, history:78 },
  { id:'S007', name:'Tigist Worku',    grade:'Grade 9',  gpa:3.4, status:'active',   math:83, english:85, science:80, history:88 },
  { id:'S008', name:'Yonas Mekonnen',  grade:'Grade 10', gpa:2.5, status:'inactive', math:62, english:67, science:60, history:63 },
];

const teachers = [
  { name:'Dr. Asnake Lemma',   subject:'Mathematics',    students:120, experience:'12 yrs', color:'#ede9ff', text:'#6C63E0' },
  { name:'Ms. Bethlehem Seid', subject:'English Lit.',   students:98,  experience:'8 yrs',  color:'#fdf0eb', text:'#F4845F' },
  { name:'Mr. Girma Abebe',    subject:'Biology',        students:110, experience:'15 yrs', color:'#e3f8f6', text:'#1DBBAA' },
  { name:'Ms. Hirut Mulugeta', subject:'History',        students:105, experience:'6 yrs',  color:'#fdf8e7', text:'#D4A017' },
  { name:'Mr. Tadele Bekele',  subject:'Chemistry',      students:87,  experience:'9 yrs',  color:'#fdeef3', text:'#D4537E' },
  { name:'Ms. Almaz Tefera',   subject:'Physics',        students:92,  experience:'11 yrs', color:'#e6f1fb', text:'#378ADD' },
];

const classes = [
  { name:'Grade 9 — Mathematics',  teacher:'Dr. Asnake Lemma',   students:38, sessions:5, color:'#6C63E0' },
  { name:'Grade 10 — English',     teacher:'Ms. Bethlehem Seid', students:34, sessions:4, color:'#F4845F' },
  { name:'Grade 11 — Biology',     teacher:'Mr. Girma Abebe',    students:36, sessions:3, color:'#1DBBAA' },
  { name:'Grade 12 — History',     teacher:'Ms. Hirut Mulugeta', students:30, sessions:4, color:'#D4A017' },
  { name:'Grade 9 — Chemistry',    teacher:'Mr. Tadele Bekele',  students:37, sessions:4, color:'#D4537E' },
  { name:'Grade 10 — Physics',     teacher:'Ms. Almaz Tefera',   students:33, sessions:3, color:'#378ADD' },
];

const attendanceDays = ['Mon','Tue','Wed','Thu','Fri'];
function randAtt() { return attendanceDays.map(() => Math.random() > 0.12 ? '✓' : '✗'); }
const attendanceData = students.map(s => ({ name: s.name, days: randAtt() }));

/* ===== ROUTING ===== */
document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    const page = item.dataset.page;
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    item.classList.add('active');
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const target = document.getElementById('page-' + page);
    if (target) {
      target.classList.add('active');
      // re-trigger animation
      target.style.animation = 'none';
      requestAnimationFrame(() => { target.style.animation = ''; });
    }
    // Close sidebar on mobile
    document.getElementById('sidebar').classList.remove('open');
  });
});

/* ===== MOBILE SIDEBAR ===== */
document.getElementById('menuToggle').addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('open');
});

/* ===== DATE ===== */
const now = new Date();
const opts = { weekday:'long', year:'numeric', month:'long', day:'numeric' };
const dateStr = now.toLocaleDateString('en-US', opts);
document.getElementById('headerDate').textContent = dateStr;
const attDateEl = document.getElementById('attDate');
if (attDateEl) attDateEl.textContent = dateStr;

/* ===== COUNTER ANIMATION ===== */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 900;
  const start = performance.now();
  function step(ts) {
    const progress = Math.min((ts - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(ease * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
document.querySelectorAll('.stat-value').forEach(animateCounter);

/* ===== DASHBOARD — RECENT STUDENTS ===== */
const tbody = document.getElementById('recentStudents');
students.slice(0, 5).forEach(s => {
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td>${s.name}</td>
    <td>${s.grade}</td>
    <td><span class="badge badge-${s.status === 'active' ? 'active' : s.status === 'warning' ? 'warning' : 'inactive'}">${s.status}</span></td>
  `;
  tbody.appendChild(tr);
});

/* ===== ATTENDANCE BAR CHART ===== */
const chartData = [
  { day:'Mon', pct:97 }, { day:'Tue', pct:94 }, { day:'Wed', pct:91 },
  { day:'Thu', pct:96 }, { day:'Fri', pct:89 },
];
const chartEl = document.getElementById('attendanceChart');
chartData.forEach(d => {
  const wrap = document.createElement('div'); wrap.className = 'bar-wrap';
  const bar = document.createElement('div'); bar.className = 'bar';
  bar.style.height = '0';
  bar.title = `${d.day}: ${d.pct}%`;
  const label = document.createElement('div'); label.className = 'bar-label'; label.textContent = d.day;
  wrap.appendChild(bar); wrap.appendChild(label);
  chartEl.appendChild(wrap);
  setTimeout(() => { bar.style.height = (d.pct / 100 * 100) + '%'; }, 200);
});

/* ===== STUDENTS TABLE ===== */
let filteredStudents = [...students];

function renderStudents(list) {
  const tbody = document.getElementById('studentsTableBody');
  tbody.innerHTML = '';
  list.forEach((s, i) => {
    const tr = document.createElement('tr');
    tr.style.animationDelay = (i * 0.04) + 's';
    tr.innerHTML = `
      <td style="color:var(--text-muted);font-size:0.78rem">${s.id}</td>
      <td style="font-weight:500">${s.name}</td>
      <td>${s.grade}</td>
      <td>${s.gpa.toFixed(1)}</td>
      <td><span class="badge badge-${s.status === 'active' ? 'active' : s.status === 'warning' ? 'warning' : 'inactive'}">${s.status}</span></td>
      <td>
        <button class="action-btn">✎ Edit</button>
        <button class="action-btn" style="color:#c0391b">✕ Remove</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}
renderStudents(students);

document.getElementById('studentSearch').addEventListener('input', filterStudents);
document.getElementById('gradeFilter').addEventListener('change', filterStudents);

function filterStudents() {
  const q = document.getElementById('studentSearch').value.toLowerCase();
  const g = document.getElementById('gradeFilter').value;
  filteredStudents = students.filter(s => {
    const matchName = s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q);
    const matchGrade = !g || s.grade === g;
    return matchName && matchGrade;
  });
  renderStudents(filteredStudents);
}

/* ===== MODAL ===== */
const overlay = document.getElementById('modalOverlay');
const openModal = () => overlay.classList.add('open');
const closeModal = () => overlay.classList.remove('open');
document.getElementById('addStudentBtn').addEventListener('click', openModal);
document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalCancel').addEventListener('click', closeModal);
document.getElementById('modalSave').addEventListener('click', () => {
  closeModal();
});
overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });

/* ===== TEACHERS ===== */
const teachersGrid = document.getElementById('teachersGrid');
teachers.forEach((t, i) => {
  const initials = t.name.split(' ').filter(w => w[0] === w[0].toUpperCase() && w.length > 1).map(w => w[0]).slice(0,2).join('');
  const card = document.createElement('div');
  card.className = 'teacher-card';
  card.style.animationDelay = (i * 0.07) + 's';
  card.innerHTML = `
    <div class="teacher-avatar" style="background:${t.color};color:${t.text}">${initials}</div>
    <div class="teacher-name">${t.name}</div>
    <div class="teacher-subject">${t.subject}</div>
    <div class="teacher-meta">${t.students} students · ${t.experience}</div>
  `;
  teachersGrid.appendChild(card);
});

/* ===== CLASSES ===== */
const classesGrid = document.getElementById('classesGrid');
classes.forEach((c, i) => {
  const card = document.createElement('div');
  card.className = 'class-card';
  card.style.animationDelay = (i * 0.07) + 's';
  card.innerHTML = `
    <div class="class-stripe" style="background:${c.color}"></div>
    <div class="class-name">${c.name}</div>
    <div class="class-teacher">${c.teacher}</div>
    <div class="class-stats">
      <div class="class-stat"><strong>${c.students}</strong>Students</div>
      <div class="class-stat"><strong>${c.sessions}</strong>Sessions/wk</div>
    </div>
  `;
  classesGrid.appendChild(card);
});

/* ===== ATTENDANCE TABLE ===== */
const attBody = document.getElementById('attendanceBody');
attendanceData.forEach(a => {
  const present = a.days.filter(d => d === '✓').length;
  const rate = Math.round((present / 5) * 100);
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td style="font-weight:500">${a.name}</td>
    ${a.days.map(d => `<td style="color:${d==='✓'?'#0a7a5a':'#c0391b'};font-weight:600">${d}</td>`).join('')}
    <td><span class="gpa-pill ${rate>=80?'gpa-a':rate>=60?'gpa-b':'gpa-d'}">${rate}%</span></td>
  `;
  attBody.appendChild(tr);
});

/* ===== GRADES TABLE ===== */
function gpaClass(g) { return g>=3.5?'gpa-a':g>=2.5?'gpa-b':g>=1.5?'gpa-c':'gpa-d'; }
const sorted = [...students].sort((a,b) => b.gpa - a.gpa);
const gradesBody = document.getElementById('gradesBody');
sorted.forEach((s, i) => {
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td style="font-weight:500">${s.name}</td>
    <td>${s.math}</td>
    <td>${s.english}</td>
    <td>${s.science}</td>
    <td>${s.history}</td>
    <td><span class="gpa-pill ${gpaClass(s.gpa)}">${s.gpa.toFixed(1)}</span></td>
    <td style="color:var(--text-muted);font-size:0.8rem">#${i+1}</td>
  `;
  gradesBody.appendChild(tr);
});
