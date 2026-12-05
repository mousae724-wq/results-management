let students = [];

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

function getAverage(g1, g2, g3) {
  return ((g1 + g2 + g3) / 3).toFixed(1);
}

document.getElementById('addBtn').addEventListener('click', () => {
  const name = nameInput.value.trim();
  const att = Number(attendanceInput.value);
  const g1 = Number(grade1Input.value);
  const g2 = Number(grade2Input.value);
  const g3 = Number(grade3Input.value);

  if (!name) return showError('من فضلك اكتب اسم الطالب');
  if (attendanceInput.value === '' || att < 0 || att > 100) return showError('نسبة الحضور لازم تكون من 0 لـ 100');
  if ([grade1Input.value, grade2Input.value, grade3Input.value].includes('')) return showError('من فضلك اكتب الـ 3 درجات');
  if ([g1, g2, g3].some(g => g < 0 || g > 100)) return showError('الدرجات لازم تكون من 0 لـ 100');

  const avg = Number(getAverage(g1, g2, g3));
  students.push({ name, att, g1, g2, g3, avg });
  renderStudents();
  nameInput.value = ''; attendanceInput.value = '';
  grade1Input.value = ''; grade2Input.value = ''; grade3Input.value = '';
  reportDiv.innerHTML = '<p class="text-muted">اضغط على "تفعيل لجنة الرأفة" لعرض التقرير.</p>';
});

function renderStudents() {
  if (students.length === 0) {
    listDiv.innerHTML = '<p class="text-muted">لم يتم إضافة أي طالب بعد.</p>';
    return;
  }
  listDiv.innerHTML = students.map((s, i) => `
    <div class="student-card d-flex justify-content-between align-items-center">
      <div><strong>${i + 1}. ${s.name}</strong><br><small>حضور: ${s.att}% - درجات: ${s.g1} / ${s.g2} / ${s.g3} - متوسط: ${s.avg}</small></div>
      <button class="btn btn-sm btn-danger" onclick="deleteStudent(${i})">حذف</button>
    </div>
  `).join('');
}

function deleteStudent(i) {
  students.splice(i, 1);
  renderStudents();
}

document.getElementById('mercyBtn').addEventListener('click', () => {
  if (students.length === 0) return showError('اضف طالب واحد على الأقل الأول');

  let html = '';
  students.forEach(s => {
    let finalAvg = s.avg;
    let status = 'ناجح';
    let mercyApplied = 'لا';
    let reason = 'ناجح بدون رأفة';

    if (s.att < 75) {
      status = 'راسب';
      reason = 'راسب بسبب الحضور أقل من 75% - لا تطبق الرأفة';
    } else if (s.avg >= 50) {
      status = 'ناجح';
      reason = 'ناجح بدون رأفة';
    } else if (s.avg >= 45 && s.avg < 50) {
      finalAvg = 50;
      status = 'ناجح';
      mercyApplied = 'نعم (+' + (50 - s.avg).toFixed(1) + ')';
      reason = 'تم رفع الدرجة للنجاح بلجنة الرأفة';
    } else {
      status = 'راسب';
      reason = 'راسب - المتوسط أقل من 45 ولا تطبق الرأفة';
    }

    html += `
      <div class="student-card">
        <strong>${s.name}</strong> - الحضور: ${s.att}%<br>
        <small>المتوسط الأصلي: ${s.avg} | المتوسط النهائي: ${finalAvg} | الرأفة: ${mercyApplied}</small><br>
        <span class="badge ${status === 'ناجح' ? 'bg-success' : 'bg-danger'}">${status}</span>
        <small> ${reason}</small>
      </div>
    `;
  });
  reportDiv.innerHTML = html;
});