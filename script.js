// بيانات الطلاب كاملة
const students = [
  {name:"ابراهيم محمد يوسف علي", nid:"30602172300353", gpa:2.95, percentage:"77.8%"},
  {name:"احمد عايد يوسف عشيري", nid:"30609202302873", gpa:2.86, percentage:"78.6%"},
  {name:"أسماء احمد علي حسن", nid:"30604252302821", gpa:3.20, percentage:"90.1%"},
  {name:"الرميساء سعد محمد عبد النبي", nid:"30601082300765", gpa:3.45, percentage:"87.3%"},
  {name:"امنية احمد علي ميهوب", nid:"30605042300644", gpa:3.60, percentage:"90.9%"},
  {name:"ايمان ممدوح عبد التواب سعداوي", nid:"30412012306203", gpa:2.97, percentage:"86.5%"},
  {name:"آية احمد سيد جبالي", nid:"30602012306843", gpa:3.20, percentage:"86.7%"},
  {name:"تقوى ابراهيم محمد ابراهيم", nid:"30609022302328", gpa:3.42, percentage:"92.6%"},
  {name:"ثريا عيد محمد عبد الحميد", nid:"30510202303563", gpa:3.30, percentage:"90.3%"},
  {name:"حبيبه حمدي ابراهيم ابوالنور", nid:"30609102302485", gpa:3.38, percentage:"87.8%"},
  {name:"حبيبه صبحي ابراهيم معوض", nid:"30609212301905", gpa:3.35, percentage:"91.2%"},
  {name:"حسام اشرف ممدوح سيد", nid:"30607042302097", gpa:3.48, percentage:"88.3%"},
  {name:"داليا حسين صميده محمد", nid:"30410242300147", gpa:2.90, percentage:"81.4%"},
  {name:"داليا محمد محمد عبد السلام", nid:"30607052302923", gpa:3.49, percentage:"85.6%"},
  {name:"رضوه زايد عبد العزيز حجاج", nid:"30601192302127", gpa:3.31, percentage:"91.5%"},
  {name:"رضوى احمد انور حافظ", nid:"30511202302261", gpa:3.14, percentage:"87.1%"},
  {name:"رضوى محمد فتحي علي", nid:"30510072301202", gpa:3.11, percentage:"87.9%"},
  {name:"ريم حمدي سيد الرامي", nid:"30607122300842", gpa:2.93, percentage:"74.9%"},
  {name:"ساره سامح ابو سريع سيد", nid:"30601132300249", gpa:3.02, percentage:"76.9%"},
  {name:"شروق محمد ابراهيم جابر", nid:"30605102303303", gpa:3.59, percentage:"88.5%"},
  {name:"شهد محمود محمد عبدالفضيل", nid:"30602072300127", gpa:3.29, percentage:"91.9%"},
  {name:"عبدالله رجب عبدالفتاح محمد", nid:"30607012301894", gpa:3.46, percentage:"88.5%"},
  {name:"علا حسين عبدالرازق لملوم", nid:"30603212302288", gpa:3.52, percentage:"89.5%"},
  {name:"منار حسن علي عبدالرحمن", nid:"30411172300965", gpa:3.84, percentage:"95.8%"},
  {name:"فاطمه محمد حسين عبدالفتاح", nid:"30601182301947", gpa:3.50, percentage:"91.4%"},
  {name:"محمد أحمد نوبي أحمد", nid:"30404302300397", gpa:3.34, percentage:"91.5%"},
  {name:"فاطمه محمد السيد احمد", nid:"30603192300925", gpa:3.26, percentage:"91.0%"},
  {name:"فاطمه ياسر محمد علي", nid:"30601102305386", gpa:3.20, percentage:"86.0%"},
  {name:"مريم سيد قرني عبدالحفيظ", nid:"30701192300528", gpa:3.13, percentage:"78.2%"},
  {name:"فاطمه محمد ابراهيم نعمان", nid:"30512022300461", gpa:2.94, percentage:"82.2%"},
  {name:"محمد عاشور صلاح محمد", nid:"30510212300678", gpa:2.55, percentage:"77.8%"},
  {name:"لمياء صلاح السيد عبد المجيد", nid:"30605212301446", gpa:2.45, percentage:"61.4%"},
  {name:"ياسمين محمود سيد عطية علي", nid:"30411152300527", gpa:3.85, percentage:"95.7%"},
  {name:"صفا محمود سيد عبدالحق", nid:"30412092301029", gpa:3.44, percentage:"93.1%"},
  {name:"هاجر صلاح احمد الغريب محمد", nid:"30612121600625", gpa:3.59, percentage:"91.9%"},
  {name:"ندى احمد سعد جاب الله مهلهل", nid:"30607072300862", gpa:3.28, percentage:"91.9%"},
  {name:"ولاء احمد عمر ابراهيم", nid:"30511062300247", gpa:3.32, percentage:"89.6%"},
  {name:"يوسف حسام محمود جابر محمد", nid:"30609252301436", gpa:3.20, percentage:"87.8%"},
  {name:"منار عبدالوهاب عمر محمود السيد", nid:"30602252301288", gpa:3.06, percentage:"86.9%"},
  {name:"منه الله ايهاب عبدالحميد عبدالله", nid:"30609172300781", gpa:2.97, percentage:"83.5%"},
  {name:"ندا خالد مصطفى عبدالعظيم", nid:"30307102302624", gpa:2.39, percentage:"81.2%"},
  {name:"نسمه سلامه محمد جمعه", nid:"30602142301509", gpa:2.73, percentage:"69.9%"},
  {name:"زينب صديق رمضان صديق", nid:"30512152301389", gpa:null, percentage:null},
  {name:"سارة مصطفى اسحق خميس", nid:"30610092300924", gpa:null, percentage:null},
  {name:"سماء قرني عزيز قرني", nid:"30501012300968", gpa:null, percentage:null},
  {name:"سندس محمود جابر سالم", nid:"30701022301147", gpa:null, percentage:null},
  {name:"سيد حسين شعبان أبوطالب", nid:"30601012301799", gpa:null, percentage:null},
  {name:"شهاب توبه عبدالعظيم عبدالعزيز", nid:"30604148800259", gpa:null, percentage:null},
  {name:"شهد محمد عبدالتواب محمد", nid:"30510182302026", gpa:null, percentage:null},
  {name:"مريم حسين عبدالحليم صعيده", nid:"30606102301684", gpa:null, percentage:null},
  {name:"مصطفى ياسر محمد رمضان السيد", nid:"30609062301375", gpa:null, percentage:null},
  {name:"ملك بسام محمد بشير", nid:"30608312301345", gpa:null, percentage:null},
  {name:"منه الله عشري علي عبدالله علي", nid:"30510222300749", gpa:null, percentage:null},
  {name:"منه ممدوح محمد سلامه", nid:"30605102302188", gpa:null, percentage:null},
  {name:"هاني محمد صلاح محمد", nid:"30511012301455", gpa:null, percentage:null}
];

// كود سري لعرض كل النتائج
const secretCode = "01097321761";

// رسائل خاصة ببعض الطلاب
const messages = {
  "30411152300527": "🎉 ألف مبروك يا ياسمين!",
  "30411172300965": "🎉 ألف مبروك يا منار!",
  "30404302300397": "💡 عملتها ازاي دي يا نوبي؟",
  "30609252301436": "👋 أخويا جو اللي في تطور دايما"
};

// دالة البحث
function searchStudent() {
  const input = document.getElementById("nid").value.trim();
  const resultDiv = document.getElementById("result");
  const allDiv = document.getElementById("allResults");
  resultDiv.innerHTML = "";
  allDiv.innerHTML = "";

  // شرط خاص للرقم القومي لعبد الله رجب
  if(input === "30607012301894"){
    resultDiv.innerHTML = "<p>🚫 انت مالك!</p>";
    return;
  }

  if (input === secretCode) {
    // عرض كل النتائج بالترتيب حسب GPA تنازلي
    const readyStudents = students.filter(s => s.gpa !== null).sort((a,b) => b.gpa - a.gpa);
    readyStudents.forEach((s, index) => {
      let msg = messages[s.nid] ? `<br><strong>${messages[s.nid]}</strong>` : "";
      allDiv.innerHTML += `<p>${index+1}. ${s.name} - GPA: ${s.gpa} - النسبة: ${s.percentage}${msg}</p>`;
    });
    // عرض الطلاب غير جاهزين
    const notReady = students.filter(s => s.gpa === null);
    notReady.forEach(s => {
      let msg = messages[s.nid] ? `<br><strong>${messages[s.nid]}</strong>` : "";
      allDiv.innerHTML += `<p>${s.name} - لم يتم التجهيز${msg}</p>`;
    });
  } else {
    // البحث بالرقم القومي
    const student = students.find(s => s.nid === input);
    if (student) {
      if(student.gpa === null) {
        let msg = messages[input] ? `<br><strong>${messages[input]}</strong>` : "";
        resultDiv.innerHTML = `<p>${student.name} - لم يتم التجهيز${msg}</p>`;
      } else {
        // ترتيب الطالب حسب GPA
        const sorted = students.filter(s => s.gpa !== null).sort((a,b) => b.gpa - a.gpa);
        const rank = sorted.findIndex(s => s.nid === input) + 1;
        let msg = messages[input] ? `<br><strong>${messages[input]}</strong>` : "";
        resultDiv.innerHTML = `<p>${student.name} - GPA: ${student.gpa} - النسبة: ${student.percentage} - الترتيب: ${rank}${msg}</p>`;
      }
    } else {
      resultDiv.innerHTML = `<p>❌ما عندناش حد بالاسم ده😕</p>`;
    }
  }
}