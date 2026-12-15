/* 메타바이브 과정 소개 페이지 공통 스크립트 — 메뉴 열기/닫기, 이메일 복사 안내 */
(function(){
"use strict";
var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

/* 모바일 메뉴 */
var header=$("#header"),menuBtn=$("#menuBtn");
if(header&&menuBtn){
 menuBtn.addEventListener("click",function(){
  var open=header.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded",open?"true":"false");
  menuBtn.textContent=open?"✕":"☰";
  menuBtn.setAttribute("aria-label",open?"메뉴 닫기":"메뉴 열기");
 });
 $$("#mobileMenu a").forEach(function(a){a.addEventListener("click",function(){
  header.classList.remove("open");menuBtn.textContent="☰";menuBtn.setAttribute("aria-expanded","false");
 })});
}

/* 토스트 */
var toastTimer;
function toast(msg){
 var t=$("#toast");if(!t)return;
 t.textContent=msg;t.classList.add("show");
 clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove("show")},2600);
}

/* 클립보드: 최신 API → 구형 방식 폴백 */
function copyText(text){
 function legacy(){
  var ta=document.createElement("textarea");ta.value=text;
  ta.style.position="fixed";ta.style.opacity="0";ta.setAttribute("readonly","");
  document.body.appendChild(ta);ta.select();ta.setSelectionRange(0,text.length);
  var ok=false;
  try{ok=document.execCommand("copy")}catch(e){ok=false}
  document.body.removeChild(ta);
  return ok;
 }
 if(navigator.clipboard&&navigator.clipboard.writeText){
  return navigator.clipboard.writeText(text).then(function(){return true},function(){return legacy()});
 }
 return Promise.resolve(legacy());
}

/* 이메일 주소 복사 버튼 (본문·푸터) */
$$("[data-copy-email]").forEach(function(btn){
 btn.addEventListener("click",function(){
  copyText("metajynii@gmail.com").then(function(ok){
   toast(ok?"이메일 주소가 복사됐어요! metajynii@gmail.com 📋"
           :"자동 복사가 안 됐어요 😢 metajynii@gmail.com을 길게 눌러 복사해 주세요");
  });
 });
});
})();
