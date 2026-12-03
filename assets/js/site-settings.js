import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getFirestore, doc, getDoc, collection, getDocs, query, orderBy, limit } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
const config={apiKey:"AIzaSyAA7i1_53JH1gcQH52IdfDS1qBX899PeU4",authDomain:"treebrowser-ec4e5.firebaseapp.com",projectId:"treebrowser-ec4e5",storageBucket:"treebrowser-ec4e5.firebasestorage.app",messagingSenderId:"1014256600005",appId:"1:1014256600005:web:8f2c71956c7aa2064fc1ac"};
try{
 const app=getApps().length?getApps()[0]:initializeApp(config),db=getFirestore(app),snap=await getDoc(doc(db,"siteContent","global"));
 if(!snap.exists())throw new Error("No custom site settings");const s=snap.data(),root=document.documentElement;
 if(s.accentColor){root.style.setProperty("--emerald",s.accentColor);root.style.setProperty("--moss",s.accentColor);}if(s.forestColor)root.style.setProperty("--forest",s.forestColor);if(s.softColor)root.style.setProperty("--sage",s.softColor);
 if(s.darkMode){root.style.setProperty("--canopy", "#10231a");root.style.setProperty("--charcoal","#08120d");}
 if(s.siteName){document.querySelectorAll(".brand span,.newtab-brand").forEach(n=>{if(n.classList.contains("newtab-brand")){let img=n.querySelector("img");n.textContent=s.siteName;if(img)n.prepend(img)}else n.textContent=s.siteName});document.title=document.title.replace(/TREE BROWSER/g,s.siteName)}
 if(s.tagline)document.querySelectorAll(".foot-top>div>p").forEach(n=>n.textContent=s.tagline);
 if(s.footerNote)document.querySelectorAll(".legal").forEach(n=>n.textContent=s.footerNote);
 if(s.logoUrl&&/^https:\/\//i.test(s.logoUrl))document.querySelectorAll(".brand img,.newtab-brand img").forEach(n=>n.src=s.logoUrl);
 const h=document.querySelector(".hero-head h1");if(h&&s.heroTitle)h.textContent=s.heroTitle;
 const d=document.querySelector(".hero-head .lead");if(d&&s.heroDescription)d.textContent=s.heroDescription;
 const actions=document.querySelectorAll(".hero-head .actions a");if(actions[0]){if(s.primaryLabel)actions[0].textContent=s.primaryLabel;if(s.primaryUrl)actions[0].href=s.primaryUrl}if(actions[1]){if(s.secondaryLabel)actions[1].textContent=s.secondaryLabel;if(s.secondaryUrl)actions[1].href=s.secondaryUrl}
 if(s.bannerEnabled&&s.bannerText){const b=document.createElement("aside");b.className="site-announcement";b.textContent=s.bannerText;b.style.cssText="position:relative;z-index:19;text-align:center;padding:11px 18px;background:var(--emerald);color:#082014;font-weight:700";document.querySelector(".site-header")?.after(b)}
 // Display the latest published announcement if no custom banner is active.
 if(!(s.bannerEnabled&&s.bannerText)){try{const q=query(collection(db,"announcements"),orderBy("createdAt","desc"),limit(1)),items=await getDocs(q);if(!items.empty){const a=items.docs[0].data();if(a.published!==false){const b=document.createElement("aside");b.className="site-announcement";b.textContent=(a.title?a.title+" — ":"")+(a.body||"");b.style.cssText="position:relative;z-index:19;text-align:center;padding:11px 18px;background:var(--emerald);color:#082014;font-weight:700";document.querySelector(".site-header")?.after(b)}}}catch(e){console.info("No public announcement",e.message)}}
 // If an installer URL has been published by the admin, turn the download placeholder into a real link.
 if(location.pathname.endsWith("download.html")){try{const d=await getDoc(doc(db,"downloads","desktop"));if(d.exists()&&/^https:\/\//i.test(d.data().url||"")){const button=document.querySelector(".page-head .dl button");if(button){const a=document.createElement("a");a.className="btn btn-primary";a.href=d.data().url;a.textContent="Download TREE BROWSER";a.rel="noopener noreferrer";button.replaceWith(a);const note=document.getElementById("dl-status");if(note)note.textContent="Official installer link published by TREE BROWSER."}}}catch(e){console.info("No installer link published",e.message)}}
}catch(e){console.info("TREE BROWSER is using its default site appearance.",e.message)}
