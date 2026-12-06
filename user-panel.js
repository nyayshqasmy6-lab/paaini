
(function(){
 const page=(location.pathname.split("/").pop()||"dashboard.html").replace(".html","");
 const current=document.querySelector('[data-panel-link="'+page+'"]');
 if(current){current.classList.add("active");current.setAttribute("aria-current","page")}
 const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback))}catch(e){return fallback}};
 const toFa=n=>new Intl.NumberFormat("fa-IR").format(n);
 const wishes=read("pianot_wish",[]);
 document.querySelectorAll("[data-panel-wish-count]").forEach(el=>el.textContent=toFa(wishes.length));
 const profile=read("pianot_profile",{});
 if(profile.fullName) document.querySelectorAll("[data-panel-user-name]").forEach(el=>el.textContent=profile.fullName);
 const profileForm=document.querySelector("#profile-form");
 if(profileForm){
   ["fullName","phone","email"].forEach(name=>{if(profile[name])profileForm.elements[name].value=profile[name]});
   profileForm.addEventListener("submit",e=>{
     e.preventDefault();
     const data=Object.fromEntries(new FormData(profileForm).entries());
     if(!data.fullName.trim()){notify("لطفاً نام و نام خانوادگی را وارد کن.");profileForm.elements.fullName.focus();return}
     localStorage.setItem("pianot_profile",JSON.stringify(data));
     document.querySelectorAll("[data-panel-user-name]").forEach(el=>el.textContent=data.fullName);
     notify("اطلاعات حساب در این مرورگر ذخیره شد.");
   });
 }
 const passwordForm=document.querySelector("#password-form");
 if(passwordForm){
   passwordForm.addEventListener("submit",e=>{
     e.preventDefault();
     const current=passwordForm.elements.currentPassword.value;
     const next=passwordForm.elements.newPassword.value;
     const confirm=passwordForm.elements.confirmPassword.value;
     if(next.length<8){notify("رمز جدید باید حداقل ۸ کاراکتر باشد.");return}
     if(next!==confirm){notify("تکرار رمز عبور با رمز جدید یکسان نیست.");passwordForm.elements.confirmPassword.focus();return}
     if(current===next){notify("رمز جدید باید با رمز فعلی متفاوت باشد.");return}
     notify("فرم معتبر است؛ برای تغییر واقعی رمز باید به سامانه احراز هویت متصل شود.");
     passwordForm.reset();
   });
 }
 function notify(message){
   let el=document.querySelector(".toast");
   if(!el){el=document.createElement("div");el.className="toast";document.body.appendChild(el)}
   el.textContent=message;el.classList.add("show");
   clearTimeout(notify.timer);notify.timer=setTimeout(()=>el.classList.remove("show"),3000);
 }
})();
