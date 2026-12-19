const $=id=>document.getElementById(id),all=lessons.flatMap((l,n)=>[0,1,2].map(j=>3*n+j)),L=j=>lessons[Math.floor(j/3)],by=t=>all.filter(j=>L(j)[0]===t),S=JSON.parse(localStorage.nabd||'{}')
const refs=arr=>arr.map(j=>`<a dir="ltr" target="_blank" rel="noopener" href="${links[j]}">${names[j]} ↗</a>`).join('')
const guides=[
['خطة القراءة','ابدأ بمسار الدم، ثم احسب حجم الضربة والنتاج القلبي. انتقل للإنزيمات وأذية الخلية ثم حركية الدواء. اقرأ الموضوع المقابل في المرجع، وأغلقه قبل الإجابة. هذه وحدات تمهيدية أصلية مرتبطة بموضوعات الكتب، ولا تشمل نصوصها أو المنهج كاملًا.',[0,1,2,3,4]],
['مسار الولايات المتحدة','Step 1 لتطبيق العلوم الأساسية، ثم Step 2 CK للمعرفة السريرية، وStep 3 لتطبيق المعرفة في الممارسة المستقلة. لو بتدرس علوم صحية فقط، الدراسة هنا لا تؤهلك للامتحان. للطلاب والخريجين الدوليين شروط تتعلق بكلية الطب وأهلية ECFMG، وللخطوة الثالثة شروط إضافية. راجع النشرة الرسمية.',[5,6]],
['مسار المملكة المتحدة','تحقّق أولًا من قبول المؤهل الطبي وإثبات الإنجليزية لدى GMC. يغطي PLAB 1 المعرفة التطبيقية، وPLAB 2 المهارات السريرية والمهنية عبر محطات عملية. يتوافق الجزآن مع متطلبات MLA. اجتيازهما خطوة ضمن التسجيل. البطاقات هنا تدريب مفتوح على التفكير والتواصل.',[7,8,9]],
['مسار ألمانيا · مثال برلين','حدّد الولاية ثم راجع جهة الترخيص. ابدأ بطلب Approbation للمؤهل الطبي من دولة ثالثة، وتابع تقييم التكافؤ ومتطلبات اللغة والاختبارات وفق خطاب الجهة. هذه قائمة تحضير مختصرة، وقد تختلف متطلبات التصديق والترجمة والمدة.',[10,11,12]]]
const docs=['تحديد الولاية وإثبات الاختصاص المكاني','الهوية والسيرة الذاتية','شهادة الطب وكشف المواد والساعات والتدريب','إثبات حق الممارسة وحسن السيرة المهنية عند انطباقه','إثبات الموثوقية واللياقة الصحية','ترجمات وتصديقات حسب الجهة','إثبات اللغة العامة ومتابعة اختبار اللغة الطبية','متابعة قرار التكافؤ واختبار المعرفة إن طُلب']
let i,t,queue,ready=false
function pending(){return all.filter(j=>S[j]?.due<=Date.now()).sort((a,b)=>S[a].due-S[b].due)}
function count(){$('due').textContent='مراجعة الآن · '+pending().length}
function review(){let q=pending();if(!q.length)return alert('لا توجد بطاقات مستحقة الآن. '+next());queue=q;go(queue.shift())}
function next(){let ms=Math.min(...Object.values(S).map(s=>s.due));return isFinite(ms)?'أقرب مراجعة · '+new Date(ms).toLocaleString('ar-EG',{day:'numeric',month:'long',hour:'numeric',minute:'2-digit'}):'قيّم إجابتك لتحديد موعد المراجعة.'}
function openTrack(k){queue=null;go(by(k).find(j=>!S[j])??by(k)[0])}
function pick(j){queue=null;go(j)}
function go(j){
i=j;ready=false;const l=L(j);t=l[0];localStorage.track=t;count()
const g=guides[t],cards=by(t),done=cards.filter(x=>S[x]).length
$('tabs').innerHTML=tracks.map((x,k)=>`<button onclick="openTrack(${k})" class="${k===t?'sel':''}">${x}</button>`).join('')
$('root').innerHTML=`<details class="guide" ${t===3&&!queue?'open':''}><summary>${g[0]} · المصادر ${t===3?'والمستندات':''}</summary><p>${g[1]}</p>${t===3?docs.map((x,k)=>`<label><input type="checkbox" ${localStorage['doc'+k]==='1'?'checked':''} onchange="localStorage['doc${k}']=+this.checked"> ${x}</label>`).join(''):''}${refs(g[2])}</details>
<div class="row"><div><small>${l[2]}</small><h1>${l[1]}</h1></div><button onclick="pick(${cards[(cards.indexOf(j)+1)%cards.length]})">تخطّي البطاقة ←</button></div>
<article><section><div class="row"><b>${queue?'مراجعة مستحقة · المتبقي '+(queue.length+1):'استرجاع نشط'}</b><small>بطاقة ${j%3+1} من 3</small></div>
<div class="hero"><div class="prompt"><svg viewBox="0 0 110 30"><path d="M0 16H26L33 11L40 16H48L53 1L61 29L69 10L75 16H110" stroke="#8df1d2" fill="none" stroke-width="2"/></svg><small>${l[2]}</small><h2 dir="auto">${l[5+j%3].split('|')[0]}</h2></div><img class="art" src="cover.webp" alt="رسم تشريحي للقلب" fetchpriority="high"></div>
<details id="read"><summary>اقرأ الدرس والمراجع</summary><p>${l[3]}</p>${refs(l[4])}</details>
<div id="action"><textarea id="attempt" dir="auto" rows="3" placeholder="اكتب إجابتك من الذاكرة أو اشرحها بصوت عالٍ…"></textarea><div class="row"><button class="primary" onclick="showAnswer(false)">قارن إجابتي</button><button onclick="showAnswer(true)">أجبت شفهيًا</button><button onclick="forgot()">مش فاكر</button></div><p id="warn" role="status"></p></div></section>
<aside><div class="row"><b>${tracks[t]}</b><small>${done} / ${cards.length} بطاقة</small></div><progress max="${cards.length}" value="${done}"></progress><div class="list">${cards.filter(x=>x%3===0).map((x,k)=>`<button class="${L(x)===l?'active':''}" onclick="pick(${x})"><b>0${k+1}</b>${L(x)[1]}<span>${[0,1,2].filter(y=>S[x+y]).length}/3</span></button>`).join('')}</div><div class="soft"><b>كل المسارات · ${Object.keys(S).length} / ${all.length}</b><br><small>${next()}</small></div><details><summary>التكرار المتباعد</summary>الأرقام تحصي البطاقات التي قيّمتها. بعد النسيان تظهر البطاقة خلال ١٠ دقائق، والصعبة غدًا. الإجابات الجيدة والسهلة تزيد الفاصل مع التكرار. استخدم مراجعة الآن لكل المسارات.</details></aside></article>`
}
function delays(){let d=S[i]?.days||0;return [1/144,1,Math.max(2,Math.round(d*2)),Math.max(4,Math.round(d*3))]}
function forgot(){showAnswer(true);$('grades').innerHTML='<button onclick="grade(0)">أعدها بعد ١٠ دقائق ←</button>'}
function showAnswer(spoken){let v=$('attempt').value.trim();if(!spoken&&!v){$('warn').textContent='حاول الكتابة أولًا أو اختر الإجابة الشفهية.';return}
$('read').open=false;let [,a,e]=L(i)[5+i%3].split('|')
$('action').innerHTML=`<p id="response" dir="auto"></p><div class="soft"><b>الإجابة النموذجية</b><p class="answer" dir="auto">${a}</p>${e}</div><p>قيّم استرجاعك بنفسك</p><div class="row" id="grades">${delays().map((d,k)=>`<button onclick="grade(${k})">${['نسيت','صعب','جيد','سهل'][k]}<br><small>${k===0?'١٠ دقائق':k===1?'غدًا':d+' يوم'}</small></button>`).join('')}</div>`;$('response').textContent=v;ready=true}
function grade(k){if(!ready)return;ready=false;let days=delays()[k];S[i]={days,due:Date.now()+Math.round(days*86400000)};localStorage.nabd=JSON.stringify(S);count()
if(queue?.length)return go(queue.shift())
let cards=by(t),j=cards.slice(cards.indexOf(i)+1).concat(cards).find(x=>!S[x]);if(!queue&&j!==undefined)return go(j)
$('root').innerHTML='<section><h1>اكتملت الجولة ✓</h1><p>'+next()+'</p><button onclick="openTrack('+t+')">عودة للدروس</button></section>';queue=null}
openTrack(Number(localStorage.track)||0);setInterval(count,15000)
