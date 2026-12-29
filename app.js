const qs=(s)=>document.querySelector(s), qsa=(s)=>Array.from(document.querySelectorAll(s));
const langBtn=qs('#lang'), modal=qs('#modal'), content=qs('#modal-content'), modalTitle=qs('#modal-title');
const translated=qsa('[data-en]');translated.forEach(el=>el.dataset.vi=el.innerHTML);
let lang='vi';try{lang=localStorage.getItem('portfolio-language')==='en'?'en':'vi'}catch{}
const t=(vi,en)=>lang==='en'?en:vi;
const localizedAttributes = qsa('[data-en-alt],[data-en-label]').map(el => {
  const attribute = el.hasAttribute('data-en-alt') ? 'alt' : 'aria-label'
  return { el, attribute, vi: el.getAttribute(attribute), en: el.dataset.enAlt ?? el.dataset.enLabel }
})
function setLanguage(){localizedAttributes.forEach(({el, attribute, vi, en}) => el.setAttribute(attribute, t(vi, en)));document.documentElement.lang=lang;translated.forEach(el=>{if(lang==='en')el.textContent=el.dataset.en;else el.innerHTML=el.dataset.vi});langBtn.textContent=lang==='vi'?'EN':'VI';langBtn.setAttribute('aria-label',lang==='vi'?'Switch to English':'Chuyển sang tiếng Việt');try{localStorage.setItem('portfolio-language',lang)}catch{}}
setLanguage();langBtn.addEventListener('click',()=>{lang=lang==='vi'?'en':'vi';setLanguage()});
const details={
transport:{title:'Passenger Transport Company Management System',titleVi:'Hệ thống quản lý công ty vận tải hành khách',vi:'Hệ thống quản lý trên nền tảng web được thiết kế để tối ưu hóa hoạt động của các công ty vận tải hành khách, bao gồm quản lý đặt chỗ, phương tiện và tài xế, lập kế hoạch chuyến đi và theo dõi doanh thu.',en:'A web-based management system designed to streamline passenger transport operations, including booking, vehicle and driver management, trip planning, and revenue tracking.',pointsVi:['Xây dựng chức năng backend với Java và Spring Boot, tích hợp RESTful API với React.','Thiết kế dữ liệu MySQL cho đơn đặt xe, phương tiện và tài xế.','Sử dụng Docker và Ubuntu trong triển khai.'],pointsEn:['Develop backend functions with Java and Spring Boot and integrate RESTful APIs with React.','Design MySQL data for bookings, vehicles and drivers.','Use Docker and Ubuntu for deployment.'],github:'https://github.com/haunt03/Passenger-Transport-Company-Management-Support-System'},
retail: {
  title: 'Internal data management system for a Japanese supermarket chain',
  titleVi: 'Hệ thống quản lý dữ liệu nội bộ cho chuỗi siêu thị Nhật Bản',
  vi: 'Với vai trò Backend Developer, tôi cùng nhóm phát triển và bảo trì hệ thống quản lý dữ liệu sản phẩm, cửa hàng, kho, nhân viên và khách hàng.',
  en: 'As a Backend Developer, I work with my team to develop and maintain a system that manages product, store, warehouse, employee and customer data.',
  pointsVi: [
    'Phát triển và tích hợp API để trao đổi dữ liệu giữa các thành phần của hệ thống.',
    'Xây dựng logic xử lý dữ liệu, làm việc với cấu trúc dữ liệu và tối ưu tốc độ xử lý cho hệ thống quy mô lớn.',
    'Sử dụng Smart, ngôn ngữ nội bộ dựa trên Shell và các câu lệnh Linux, cùng với Google Cloud Storage (GCS), SQL và Docker.'
  ],
  pointsEn: [
    'Develop and integrate APIs for data exchange between system components.',
    'Implement data processing logic, work with data structures and improve processing performance at scale.',
    'Use Smart, an internal language based on shell scripting and Linux commands, along with Google Cloud Storage (GCS), SQL and Docker.'
  ]
},
learning:{title:'Online Learning Application',vi:'Ứng dụng web và mobile hỗ trợ học trực tuyến và quản lý khóa học, phát triển trong giai đoạn thực tập dưới hướng dẫn mentor.',en:'Web and mobile applications supporting online learning and course management, developed during an internship under mentor guidance.',pointsVi:['Tham gia phát triển chức năng ứng dụng.','Sử dụng Java, Spring Boot, Android Studio, XML và MySQL.','Sử dụng HTML, CSS và JavaScript ở phần giao diện web.','Làm việc với RESTful API và Git.'],pointsEn:['Contribute to application features.','Use Java, Spring Boot, Android Studio, XML and MySQL.','Use HTML, CSS and JavaScript for the web interface.','Work with RESTful APIs and Git.']}
};
function openModal(title,html){modalTitle.textContent=title;content.innerHTML=html;if(!modal.open)modal.showModal();document.body.style.overflow='hidden';qs('#close').focus()}
qsa('.project-open').forEach(button=>button.addEventListener('click',()=>{const d=details[button.dataset.project];openModal(t('Chi tiết dự án','Project details'),'<h3>'+t(d.titleVi||d.title,d.title)+'</h3>'+(button.closest('.project').querySelector('.project-meta').outerHTML)+'<p>'+t(d.vi,d.en)+'</p><h3>'+t('Phạm vi tham gia','Contributions')+'</h3><ul>'+t(d.pointsVi,d.pointsEn).map(x=>'<li>'+x+'</li>').join('')+'</ul>'+button.closest('.project').querySelector('.project-tech').outerHTML+(d.github?'<a class="btn primary" target="_blank" rel="noopener" href="'+d.github+'">GitHub repository</a>':''))}));
qs('#quick').addEventListener('click',()=>openModal(t('Hồ sơ nhanh','Quick profile'),'<div class="modal-profile"><img src="assets/portrait-000.png" alt="Nguyễn Thúy Hậu"><div><h3>Nguyễn Thúy Hậu</h3><p>Software Engineer</p><p>'+t('Quê quán: Phú Thọ · Làm việc tại: Hà Nội','Hometown: Phú Thọ · Working in: Hanoi')+'</p></div></div><h3>'+t('Kinh nghiệm','Experience')+'</h3><p>Hachinet — Backend Developer (01/2026–'+t('Nay','Present')+')<br>FPT Software — Full-stack Developer (03–12/2025)</p><h3>'+t('Học vấn & định hướng','Education & goals')+'</h3><p>'+t('Đại học FPT · Kỹ thuật phần mềm · GPA 3.2/4.0. Định hướng BA/PO.','FPT University · Software Engineering · GPA 3.2/4.0. BA/PO direction.')+'</p><div class="modal-actions"><button type="button" class="btn primary" data-cv aria-haspopup="dialog">'+t('Tải CV','Download CV')+'</button><a class="btn outline" href="mailto:haunt031220@gmail.com">Email</a><a class="btn outline" href="https://github.com/haunt03" target="_blank" rel="noopener">GitHub</a></div>'));
qs('#close').addEventListener('click',()=>modal.close());modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});modal.addEventListener('close',()=>document.body.style.overflow='');
const menu=qs('#menu'), nav=qs('#nav');menu.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(opened))});qsa('#nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight;qs('#progress').style.width=(max>0?scrollY/max*100:0)+'%';const active=qsa('#nav a').filter(a=>qs(a.getAttribute('href')).getBoundingClientRect().top<145).pop();qsa('#nav a').forEach(a=>a.classList.toggle('active',a===active))}
addEventListener('scroll',updateScroll,{passive:true});updateScroll();
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:0.05});qsa('.section:not(.skills) .section-heading,.project,.timeline article').forEach(el=>{el.classList.add('reveal');observer.observe(el)})}

for (const rail of qsa('.story-flow,.cert-list')) {
  const heading = rail.closest('section').querySelector('h2')
  heading.id = rail.closest('section').id + '-title'
  rail.setAttribute('aria-labelledby', heading.id)
  rail.setAttribute('role', 'region')
  rail.tabIndex = 0
  if (rail.matches('.cert-list')) continue

  rail.classList.add('rail')
  const controls = document.createElement('div')
  controls.className = 'rail-controls'
  controls.innerHTML = '<button type="button">←</button><span aria-live="polite"></span><button type="button">→</button>'
  rail.before(controls)
  const [prev, label, next] = controls.children
  const cards = [...rail.children]
  const step = () => cards[1].offsetLeft - cards[0].offsetLeft
  const index = () => Math.round(rail.scrollLeft / step())
  function refresh() {
    const start = index() + 1
    const count = Math.round((rail.clientWidth + 18) / step())
    label.textContent = (count > 1 ? start + '–' + (start + count - 1) : start) + ' / ' + cards.length
    prev.disabled = rail.scrollLeft <= 1
    next.disabled = rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 1
    prev.setAttribute('aria-label', t('Trước', 'Previous'))
    next.setAttribute('aria-label', t('Tiếp theo', 'Next'))
  }
  function move(delta) {
    rail.scrollTo({left:(index()+delta)*step(),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  }
  prev.onclick = () => move(-1)
  next.onclick = () => move(1)
  rail.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    rail.focus({preventScroll:true})
    move(e.key === 'ArrowRight' ? 1 : -1)
  })
  rail.addEventListener('scroll', refresh, {passive:true})
  langBtn.addEventListener('click', refresh)
  new ResizeObserver(refresh).observe(rail)
  refresh()
}

function chooseCV() {
  openModal(t('Chọn ngôn ngữ CV', 'Choose a CV language'),
    '<div class="cv-options">' +
    '<a class="btn primary" download href="assets/CV_NguyenThuyHau_SoftwareEngineer_VN.pdf" lang="vi">Tiếng Việt ↓</a>' +
    '<a class="btn outline" download href="assets/CV_NguyenThuyHau_SoftwareEngineer_EN.pdf" lang="en">English ↓</a></div>')
  modal.scrollTop = 0
}
qs('#cv').addEventListener('click', chooseCV)
content.addEventListener('click', event => {
  if (event.target.closest('[data-cv]')) chooseCV()
})
