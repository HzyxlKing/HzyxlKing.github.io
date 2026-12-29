// The code of the invitation is behind the # of the address. Browsers never send that part to a server.
const code = decodeURIComponent(location.hash.slice(1)).toUpperCase().replace(/[^A-Z0-9]/g, '');
if (/^[A-Z0-9]{10}$/.test(code)) {
  document.getElementById('code').textContent = `${code.slice(0, 5)} ${code.slice(5)}`;
  document.getElementById('open').href = `intent://join/${code}#Intent;scheme=pokerhandtracker;package=app.pokerhandtracker;end`;
} else {
  document.getElementById('invitation').hidden = true;
  document.getElementById('broken').hidden = false;
}
