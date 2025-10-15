(function(){
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear().toString();
  var form = document.getElementById('loginForm');
  if (form) {
    form.addEventListener('submit', function(e){
      e.preventDefault();
      window.location.href = './dashboard.html';
    });
  }
})();
