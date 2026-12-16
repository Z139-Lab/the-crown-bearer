const button=document.querySelector('#open');
const letter=document.querySelector('#letter');
if(button&&letter){letter.hidden=true;button.hidden=false;button.addEventListener('click',()=>{const open=letter.hidden;letter.hidden=!open;button.setAttribute('aria-expanded',String(open));button.textContent=open?'Close the letter · 關閉密函':'Break the seal · 開啟密函';});}
