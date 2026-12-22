// Choosing a practice area above fills in the form's topic
const topic = document.getElementById('topic');
for (const a of document.querySelectorAll('.areas a')) {
  const name = a.textContent[0].toUpperCase() + a.textContent.slice(1);
  topic.add(new Option(name));
  a.addEventListener('click', () => { topic.value = name; });
}
topic.add(new Option('Something else'));

// A phone number is needed only when someone asks to be called
const phone = document.getElementById('phone'), byPhone = document.getElementById('byphone');
document.getElementById('write').addEventListener('change', () => { phone.required = byPhone.checked; });
