window.VIDEO_DATA={"robot-physical": {"src": "assets/videos/robot-prototype.mp4", "poster": "assets/video-start-robotic-storage.jpg", "title": "Robotic storage — physical prototype"}, "robot-concept": {"src": "assets/videos/robot-automation.mp4", "poster": "assets/video-start-robot-automation.jpg", "title": "Automated storage — control and simulation"}, "arduino": {"src": "assets/videos/arduino.mp4", "poster": "assets/video-start-arduino.jpg", "title": "Arduino mobile robot — demonstration"}, "ros": {"src": "assets/videos/ros-gazebo.mp4", "poster": "assets/video-start-ros.jpg", "title": "ROS & Gazebo — simulation"}, "hexarotor": {"src": "assets/videos/catia-hexarotor.mp4", "poster": "assets/video-start-hexarotor.jpg", "title": "CATIA V5 — mechanical design and assembly"}};
document.addEventListener('DOMContentLoaded',()=>{'use strict';document.documentElement.classList.add('js');const menu=document.getElementById('mobile-toggle'),links=document.getElementById('site-links');if(menu&&links){menu.addEventListener('click',()=>{let open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false')}));}const r=document.querySelectorAll('.reveal');if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -30px 0px'});r.forEach(e=>io.observe(e));}else r.forEach(e=>e.classList.add('visible'));const word=document.getElementById('hero-word');if(word&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){const words=['curiosity.','empathy.','creativity.','integrity.','adaptability.','optimism.','leadership.'];let idx=0;setInterval(()=>{word.classList.add('fade');setTimeout(()=>{idx=(idx+1)%words.length;word.textContent=words[idx];word.classList.remove('fade')},370)},2600);}const dialog=document.getElementById('video-dialog'),v=document.getElementById('project-video'),vt=document.getElementById('video-title'),orig=document.getElementById('original-video');const videos=window.VIDEO_DATA;if(dialog&&v){document.querySelectorAll('[data-video]').forEach(b=>b.addEventListener('click',()=>{const name=b.dataset.video,item=videos[name];if(!item)return;vt.textContent=item.title;v.poster=item.poster;v.src=item.src;orig.href=item.src;dialog.showModal();}));let close=()=>{v.pause();v.removeAttribute('src');v.load();dialog.close();};document.getElementById('close-video').addEventListener('click',close);dialog.addEventListener('click',e=>{if(e.target===dialog)close()});dialog.addEventListener('close',()=>{v.pause();v.removeAttribute('src');v.load();});} });
// Additional site interactions: image gallery and updated source handling.
document.addEventListener('DOMContentLoaded',()=>{
 const items=document.querySelectorAll('[data-lightbox]');
 if(items.length){
   const modal=document.createElement('dialog');modal.className='image-dialog';modal.innerHTML='<button type="button" class="image-dialog-close" aria-label="Close enlarged image">✕</button><img alt="Expanded image"><p>Click outside the image or press Escape to close.</p>';
   document.body.appendChild(modal);
   items.forEach(item=>item.addEventListener('click',()=>{const image=modal.querySelector('img');image.src=item.dataset.lightbox;image.alt=item.querySelector('img')?.alt||'Portfolio photo';modal.showModal()}));
   modal.querySelector('button').addEventListener('click',()=>modal.close());
   modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
 }
 document.querySelectorAll('a[href^="#"]').forEach(a=>{const h=a.getAttribute('href');if(h==='#')a.setAttribute('href','index.html')});
});

// Graceful fallback when a local video cannot be decoded.
document.addEventListener('DOMContentLoaded',()=>{
 const video=document.getElementById('project-video'),error=document.getElementById('video-error');
 if(video&&error){video.addEventListener('error',()=>{error.hidden=false});video.addEventListener('loadedmetadata',()=>{error.hidden=true});document.querySelectorAll('[data-video]').forEach(button=>button.addEventListener('click',()=>{error.hidden=true}));}
});

// An explicit copy-to-clipboard fallback for visitors without a configured mail app.
document.addEventListener('DOMContentLoaded',()=>{
 const button=document.querySelector('[data-copy-email]');
 if(!button)return;
 button.addEventListener('click',async()=>{
   const address=button.dataset.copyEmail, status=document.getElementById('copy-email-status');
   let success=false;
   try{ if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(address);success=true;} }catch(e){}
   if(!success){const temp=document.createElement('textarea');temp.value=address;temp.style.position='fixed';temp.style.top='-1000px';document.body.appendChild(temp);temp.select();try{success=document.execCommand('copy');}catch(e){}temp.remove();}
   if(status){status.textContent=success?'Email address copied!':'Copy this address: '+address;}
 });
});
