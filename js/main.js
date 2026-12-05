// ===== Task 3 - Student Class with Encapsulation =====
class Student {
  #name;
  #attendance;
  #grades;

  constructor(name, attendance, grades) {
    this.name = name;
    this.attendance = attendance;
    this.grades = grades;
  }

  set name(value) {
    if (!value || value.trim() === '') {
      throw new Error('من فضلك اكتب اسم الطالب');
    }
    this.#name = value.trim();
  }
  get name() { return this.#name; }

  set attendance(value) {
    if (value === '' || value === null || isNaN(value)) {
      throw new Error('من فضلك اكتب نسبة الحضور');
    }
    value = Number(value);
    if (value < 0 || value > 100) {
      throw new Error('نسبة الحضور لازم تكون من 0 لـ 100');
    }
    this.#attendance = value;
  }
  get attendance() { return this.#attendance; }

  set grades(value) {
    if (!value || value.length !== 3) {
      throw new Error('من فضلك اكتب الـ 3 درجات');
    }
    for (let g of value) {
      if (g === '' || g === null || isNaN(g)) {
        throw new Error('من فضلك اكتب الـ 3 درجات');
      }
      g = Number(g);
      if (g < 0 || g > 100) {
        throw new Error('الدرجات لازم تكون من 0 لـ 100');
      }
    }
    this.#grades = value.map(Number);
  }
  get grades() { return this.#grades; }

  get average() {
    return (this.#grades[0] + this.#grades[1] + this.#grades[2]) / 3;
  }
}

// ===== DOM Elements =====
const studentsList = [];
const nameInput = document.getElementById('studentName');
const attendanceInput = document.getElementById('attendance');
const grade1Input = document.getElementById('grade1');
const grade2Input = document.getElementById('grade2');
const grade3Input = document.getElementById('grade3');
const errorBox = document.getElementById('errorBox');
const listDiv = document.getElementById('studentsListDiv');
const reportDiv = document.getElementById('reportDiv');

function showError(msg) {
  errorBox.textContent = msg;
  errorBox.classList.remove('d-none');
  setTimeout(() => errorBox.classList.add('d-none'), 3000);
}

function renderStudents() {
  if (studentsList.length === 0) {
    listDiv.innerHTML = '<p class="text-muted">لم يتم إضافة أي طالب بعد.</p>';
    return;
  }
  listDiv.innerHTML = studentsList.map((s, i) => `
    <div class="student-card d-flex justify-content-between align-items-center">
      <div><strong>${i + 1}. ${s.name}</strong><br><small>حضور: ${s.attendance}% - درجات: ${s.grades.join(' / ')} - متوسط: ${s.average.toFixed(1)}</small></div>
      <button class="btn btn-sm btn-danger" onclick="deleteStudent(${i})">حذف</button>
    </div>
  `).join('');
}

function deleteStudent(i) {
  studentsList.splice(i, 1);
  renderStudents();
}

// ===== Add Student with Try/Catch =====
document.getElementById('addBtn').addEventListener('click', () => {
  try {
    const student = new Student(
      nameInput.value,
      attendanceInput.value,
      [grade1Input.value, grade2Input.value, grade3Input.value]
    );
    studentsList.push(student);
    renderStudents();
    nameInput.value = ''; attendanceInput.value = '';
    grade1Input.value = ''; grade2Input.value = ''; grade3Input.value = '';
    reportDiv.innerHTML = '<p class="text-muted">اضغط على "تفعيل لجنة الرأفة" لعرض التقرير.</p>';
  } catch (error) {
    showError(error.message);
  }
});

// ===== Mercy Committee - Filter / Map / Reduce =====
document.getElementById('mercyBtn').addEventListener('click', () => {
  if (studentsList.length === 0) return showError('اضف طالب واحد على الأقل الأول');

  // Filter: المتعثرين من 40 لـ 49
  const struggling = studentsList.filter(s => s.average >= 40 && s.average <= 49);

  // Map: +5 درجات رأفة
  const afterMercy = struggling.map(s => ({
    name: s.name,
    oldAvg: s.average,
    newAvg: s.average + 5
  }));

  // Reduce: المتوسط العام بعد الرأفة - مع حماية من القسمة على صفر
  const generalAvg = afterMercy.length === 0 ? 0 :
    afterMercy.reduce((sum, s) => sum + s.newAvg, 0) / afterMercy.length;

  let html = `<h5>عدد الطلاب المتعثرين: ${struggling.length}</h5>`;

  if (struggling.length === 0) {
    html += `<p class="text-muted">لا يوجد طلاب متعثرين.</p>`;
  } else {
    html += `<p><strong>أسماء الطلاب المتعثرين:</strong></p><ul>`;
    afterMercy.forEach(s => {
      html += `<li>${s.name} - المتوسط قبل: ${s.oldAvg.toFixed(1)} - بعد الرأفة: ${s.newAvg.toFixed(1)}</li>`;
    });
    html += `</ul>`;
    html += `<p><strong>المتوسط العام بعد الرأفة: ${generalAvg.toFixed(1)}</strong></p>`;
  }

  reportDiv.innerHTML = html;
});