const menuBtn=document.getElementById('menuBtn'),navbar=document.getElementById('navbar');
menuBtn.addEventListener('click',()=>{const open=navbar.classList.toggle('show');menuBtn.setAttribute('aria-expanded',String(open));});
document.querySelectorAll('#navbar a').forEach(a=>a.addEventListener('click',()=>{navbar.classList.remove('show');menuBtn.setAttribute('aria-expanded','false');}));
const themeBtn=document.getElementById('themeBtn');
themeBtn.addEventListener('click',()=>{document.body.classList.toggle('dark');themeBtn.textContent=document.body.classList.contains('dark')?'☀️':'🌙';});
const topBtn=document.getElementById('topBtn');
window.addEventListener('scroll',()=>{topBtn.style.display=window.scrollY>300?'block':'none';});
topBtn.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
const sections=document.querySelectorAll('main section[id]'),navLinks=document.querySelectorAll('#navbar a');
window.addEventListener('scroll',()=>{let current='';sections.forEach(s=>{if(window.scrollY>=s.offsetTop-150)current=s.id;});navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+current));});
const questions=[
{q:'ما هو قانون مور؟',a:['ملاحظة حول تضاعف عدد الترانزستورات تقريبًا كل عامين','قانون خاص بسرعة الإنترنت','قانون خاص بتصميم الشاشات'],c:0},
{q:'من صاحب ملاحظة قانون مور؟',a:['ألبرت أينشتاين','جوردون مور','إسحاق نيوتن'],c:1},
{q:'ما الاستخدام الشائع لوحدة GPU؟',a:['تخزين الملفات فقط','تشغيل الشاشة فقط','تنفيذ عمليات حسابية متوازية'],c:2},
{q:'أي مما يلي يمثل تحديًا للمعالجات؟',a:['ارتفاع الحرارة واستهلاك الطاقة','زيادة حجم الورق','بطء لوحة المفاتيح'],c:0},
{q:'ما وظيفة مراكز البيانات؟',a:['طباعة المستندات فقط','تشغيل الخوادم وتخزين ومعالجة البيانات','تصنيع الهواتف'],c:1}
];
let current=0,score=0,answered=false;
const qEl=document.getElementById('question'),aEl=document.getElementById('answers'),rEl=document.getElementById('result'),next=document.getElementById('nextQuestion'),scoreEl=document.getElementById('score'),progress=document.getElementById('progress');
function showQuestion(){const q=questions[current];qEl.textContent=q.q;progress.textContent=`السؤال ${current+1} من ${questions.length}`;aEl.innerHTML='';rEl.textContent='';scoreEl.textContent='';answered=false; q.a.forEach((answer,i)=>{const b=document.createElement('button');b.className='answer';b.textContent=answer;b.addEventListener('click',()=>checkAnswer(i,b));aEl.appendChild(b);});next.textContent=current===questions.length-1?'عرض النتيجة':'السؤال التالي';}
function checkAnswer(index,selected){if(answered)return;answered=true;const correct=questions[current].c;aEl.querySelectorAll('button').forEach((b,i)=>{b.disabled=true;if(i===correct)b.classList.add('correct');});if(index===correct){score++;rEl.textContent='إجابة صحيحة! أحسنت 👏';rEl.style.color='#219653';}else{selected.classList.add('wrong');rEl.textContent='إجابة غير صحيحة. الإجابة الصحيحة باللون الأخضر.';rEl.style.color='#d64545';}}
function finish(){qEl.textContent='انتهى الاختبار 🎉';progress.textContent='اكتمل الاختبار';aEl.innerHTML='';rEl.textContent=`نتيجتك: ${score} من ${questions.length}`;scoreEl.textContent=score===questions.length?'ممتاز! جميع إجاباتك صحيحة 🏆':'شكرًا لمشاركتك، يمكنك إعادة الاختبار.';next.textContent='إعادة الاختبار';next.onclick=restart;}
function restart(){current=0;score=0;next.onclick=null;showQuestion();}
next.addEventListener('click',()=>{if(!answered){rEl.textContent='اختر إجابة أولًا!';rEl.style.color='#d64545';return;}if(current<questions.length-1){current++;showQuestion();}else finish();});
showQuestion();
