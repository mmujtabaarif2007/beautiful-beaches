





  (function () {
  var form = document.getElementById('suForm');
  var success = document.getElementById('suSuccess');

  var eyeOpen = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
  var eyeOff = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';

  form.querySelectorAll('.su-toggle').forEach(function (btn) {
    btn.innerHTML = eyeOpen;
    btn.addEventListener('click', function () {
      var input = document.getElementById(btn.dataset.target);
      var showing = input.type === 'text';
      input.type = showing ? 'password' : 'text';
      btn.innerHTML = showing ? eyeOpen : eyeOff;
      btn.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
    });
  });

  function check(id, valid) {
    document.getElementById(id).closest('.su-field').classList.toggle('su-invalid', !valid);
    return valid;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var username = document.getElementById('suUsername').value.trim();
    var email = document.getElementById('suEmail').value.trim();
    var age = Number(document.getElementById('suAge').value);
    var password = document.getElementById('suPassword').value;
    var confirm = document.getElementById('suConfirm').value;

    var results = [
      check('suUsername', username.length >= 3),
      check('suEmail', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)),
      check('suAge', Number.isInteger(age) && age >= 13 && age <= 120),
      check('suPassword', password.length >= 8),
      check('suConfirm', confirm !== '' && confirm === password)
    ];

    if (results.every(Boolean)) {
      success.style.display = 'block';
      form.reset();
    } else {
      success.style.display = 'none';
    }
  });
})();




var KEY = 'beachQueriesList';
  var form = document.getElementById('qpForm');
  var list = document.getElementById('qpList');
  var empty = document.getElementById('qpEmpty');
  var clearBtn = document.getElementById('qpClear');
  var thanks = document.getElementById('qpThanks');

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; }
    catch (e) { return []; }
  }
  function save(items) {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {}
  }

  function render() {
    var items = load();
    list.innerHTML = '';
    empty.classList.toggle('d-none', items.length > 0);
    clearBtn.classList.toggle('d-none', items.length === 0);

    items.forEach(function (q) {
      var li = document.createElement('li');

      var topic = document.createElement('span');
      topic.className = 'qp-topic';
      topic.textContent = q.topic;

      var msg = document.createElement('p');
      msg.textContent = q.message;

      var meta = document.createElement('small');
      meta.textContent = q.name + ' • ' + q.date;

      li.appendChild(topic);
      li.appendChild(msg);
      li.appendChild(meta);
      list.appendChild(li);
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var items = load();
    items.unshift({
      name: document.getElementById('qpName').value.trim(),
      email: document.getElementById('qpEmail').value.trim(),
      topic: document.getElementById('qpTopic').value,
      message: document.getElementById('qpMessage').value.trim(),
      date: new Date().toLocaleDateString()
    });
    save(items);
    form.reset();
    render();
    thanks.classList.remove('d-none');
    setTimeout(function () { thanks.classList.add('d-none'); }, 4000);
  });

  clearBtn.addEventListener('click', function () {
    save([]);
    render();
  });

  render();








  