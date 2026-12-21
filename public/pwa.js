/* تثبيت ببو ماركت كتطبيق — زر مباشر من غير قائمة الثلاث نقاط.
   كروم وإيدج وسامسونج إنترنت (هاتف وكمبيوتر): تثبيت حقيقي بضغطة.
   سفاري آيفون ما بيدي المواقع زر تثبيت مباشر أصلاً، فالزر بيوري
   خطوات «إضافة إلى الشاشة الرئيسية» بصراحة بدل وعد كاذب. */
(function () {
  "use strict";
  var card = document.getElementById("installCard");
  var btn = document.getElementById("installBtn");
  var hint = document.getElementById("installHint");
  if (!card || !btn) return;

  function isStandalone() {
    return window.matchMedia("(display-mode: standalone)").matches ||
           window.matchMedia("(display-mode: minimal-ui)").matches ||
           window.navigator.standalone === true;
  }
  if (isStandalone()) { card.hidden = true; return; }

  var ua = navigator.userAgent || "";
  var isIOS = /iPhone|iPad|iPod/.test(ua) ||
              (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var isAndroid = /Android/.test(ua);
  var isFirefox = /Firefox/.test(ua);
  var deferred = null;

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferred = e;
    card.hidden = false;
    btn.disabled = false;
  });

  window.addEventListener("appinstalled", function () {
    deferred = null;
    card.hidden = true;
  });

  function showHint(html) {
    hint.innerHTML = html;
    hint.hidden = false;
  }

  btn.addEventListener("click", function () {
    if (deferred) {
      var p = deferred;
      deferred = null;
      p.prompt();
      if (p.userChoice) {
        p.userChoice.then(function (choice) {
          if (choice.outcome === "accepted") {
            card.hidden = true;
          } else {
            showHint("تمام، التثبيت موجود هنا في أي وقت. اضغط الزر تاني لما تكون جاهز، أو حدّث الصفحة لو المتصفح طلب كده.");
          }
        }).catch(function () {});
      }
      return;
    }
    if (isIOS) {
      showHint("<b>على الآيفون:</b> اضغط زر المشاركة <span aria-hidden=\"true\">⎋</span> تحت الشاشة، وبعدها اختر <b>«إضافة إلى الشاشة الرئيسية»</b> ثم «إضافة». حتلقى أيقونة ببو ماركت جنب تطبيقاتك.");
    } else if (isAndroid) {
      showHint("<b>على الأندرويد:</b> لو نافذة التثبيت ما ظهرت، افتح قائمة المتصفح واختر <b>«تثبيت التطبيق»</b> أو «إضافة إلى الشاشة الرئيسية». في كروم عادةً الزر ده بيشتغل مباشرة بعد ثواني من فتح الصفحة، فجرّب تاني.");
    } else if (isFirefox) {
      showHint("<b>فايرفوكس على الكمبيوتر</b> ما بيدعم تثبيت المواقع كتطبيقات. افتح الموقع في كروم أو إيدج واضغط الزر ده، أو احفظو في المفضلة هنا.");
    } else {
      showHint("<b>على الكمبيوتر:</b> في كروم أو إيدج اضغط أيقونة التثبيت في شريط العنوان فوق، أو حدّث الصفحة وجرّب الزر ده تاني. لو التطبيق مثبت عندك أصلاً، المتصفح ما حيوري النافذة من جديد.");
    }
  });

  /* تسجيل عامل الخدمة + فحص تحديث عند كل فتح */
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("/sw.js").then(function (reg) {
        reg.update().catch(function () {});
        reg.addEventListener("updatefound", function () {
          var w = reg.installing;
          if (!w) return;
          w.addEventListener("statechange", function () {
            if (w.state === "installed" && navigator.serviceWorker.controller) {
              w.postMessage("skip-waiting");
            }
          });
        });
      }).catch(function () {});
    });
  }
})();
