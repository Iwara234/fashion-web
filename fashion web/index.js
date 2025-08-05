 const bar = document.getElementById("bar");
 const nav = document.getElementById("navbar");
  const make = document.getElementById("close");

 if (bar){
  bar.addEventListener('click', () => {
    nav.classList.add('active')
  })
 }

 if(make){
  make.addEventListener('click', () => {
    nav.classList.remove('active');
  })
 }

 ;

const toggleBtn = document.getElementById('theme-toggle');
let isDark = localStorage.getItem('theme') === 'dark';
``
applyTheme();

toggleBtn.addEventListener('click', () => {
  isDark = !isDark;
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  applyTheme();
});

function applyTheme() {
  if (isDark) {
    document.body.classList.add('dark-theme');
    toggleBtn.innerHTML = '<span class="icon">🌙</span>';
    toggleBtn.style.backgroundColor = 'black'
    toggleBtn.style.left = '10px'
  } else {
    document.body.classList.remove('dark-theme');
    toggleBtn.innerHTML = '<span class="icon">☀️</span>';
    toggleBtn.style.backgroundColor = 'white'
    toggleBtn.style.left = '0px'
  }
}
