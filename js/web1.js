// ===== 登录表单提交逻辑（前端只负责把输入发给后端，漏洞在后端拼接 SQL）=====
const form = document.getElementById('loginForm');
const message = document.getElementById('message');

// 教学辅助：把后端实际执行的 SQL 回显出来，方便观察闭合方式与注入效果
function appendSql(sql) {
  if (!sql) return;
  const el = document.createElement('div');
  el.className = 'sql-echo';
  el.textContent = 'SQL: ' + sql;
  message.appendChild(el);
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  message.hidden = false;
  message.className = 'message';
  message.textContent = '验证中…';

  try {
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();

    if (res.ok) {
      message.classList.add('ok');
      message.textContent = `登录成功：${data.user}（角色：${data.role}）`;
      if (data.flag) {
        const flagLine = document.createElement('div');
        flagLine.className = 'flag-line';
        flagLine.textContent = 'FLAG: ' + data.flag;
        message.appendChild(flagLine);
      }
      appendSql(data.sql);
    } else {
      message.classList.add('err');
      message.textContent = data.message || '用户名或密码错误';
      appendSql(data.sql);
    }
  } catch (err) {
    message.classList.add('err');
    message.textContent = '请求失败：' + err.message;
  }
});
