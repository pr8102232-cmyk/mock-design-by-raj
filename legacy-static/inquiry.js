(() => {
  const form=document.querySelector('#inquiry-form');
  if (!form) return;
  const steps=[...form.querySelectorAll('.form-step')];
  const next=document.querySelector('#next'),back=document.querySelector('#back'),send=document.querySelector('#send');
  const status=document.querySelector('#form-status'), review=document.querySelector('#review-details'), notice=document.querySelector('#preview-notice');
  const endpoint=window.DBR_INQUIRY_ENDPOINT || '';
  // An inquiry opened through the virtual-design call to action starts with
  // that service selected; the visitor may change the selection in step two.
  if(new URLSearchParams(window.location.search).get('service')==='virtual'){
    const virtual=form.querySelector('input[name="Services"][value="Virtual interior design"]');
    if(virtual)virtual.checked=true;
  }

  let current=0, submitting=false;
  function fieldsOf(step){return [...step.querySelectorAll('input,select,textarea')];}
  function validateStep(step){
    for(const el of fieldsOf(step)){if(!el.checkValidity()){el.reportValidity();return false;}}
    return true;
  }
  function collect(){
    const result={};
    for(const [key,val] of new FormData(form).entries()){
      if(!String(val).trim()) continue;
      if(key in result)result[key]=[].concat(result[key],val);else result[key]=val;
    }
    return result;
  }
  function showReview(){
    review.replaceChildren();
    for(const [name,value] of Object.entries(collect())){
      const dt=document.createElement('dt'),dd=document.createElement('dd');
      dt.textContent=name;dd.textContent=Array.isArray(value)?value.join(', '):value;
      review.append(dt,dd);
    }
  }
  function show(index,focus=true){
    current=index;steps.forEach((step,i)=>step.hidden=i!==current);
    const reviewing=current===steps.length-1;
    document.querySelector('#step-count').textContent=reviewing?'Review':`Step ${current+1} of 5`;
    document.querySelector('#step-name').textContent=steps[current].dataset.title;
    document.querySelector('#step-progress').value=Math.min(current+1,5);
    back.hidden=current===0;next.hidden=reviewing;send.hidden=!reviewing;
    next.textContent=current===4?'Review inquiry':'Continue';
    send.textContent=endpoint?'Send inquiry':'Complete preview';
    notice.hidden=!!endpoint;
    status.textContent='';
    if(reviewing)showReview();
    if(focus){steps[current].querySelector('h2').focus({preventScroll:true});document.querySelector('.form-card').scrollIntoView({block:'start',behavior:'instant'});}
  }
  next.addEventListener('click',()=>{if(validateStep(steps[current])) show(current+1);});
  back.addEventListener('click',()=>{if(!submitting)show(current-1);});
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    if(current!==steps.length-1){if(validateStep(steps[current]))show(current+1);return;}
    if(submitting)return;
    // Verify every step again before submission, showing any invalid field.
    for(let i=0;i<steps.length-1;i++){
      if(fieldsOf(steps[i]).some(el=>!el.checkValidity())){
        show(i);validateStep(steps[i]);return;
      }
    }
    if(!endpoint){status.textContent='Preview complete. No personal information was submitted or stored.';return;}
    submitting=true;send.disabled=true;back.disabled=true;send.textContent='Sending…';status.textContent='';
    try{
      const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(collect())});
      if(!response.ok)throw new Error('Submission failed');
      status.textContent='Thank you for your inquiry. Designs by RAJ will be in touch.';
      form.reset();review.replaceChildren();send.hidden=true;back.hidden=true;
    }catch(error){status.textContent='Your inquiry could not be sent. Please try again.';}
    finally{submitting=false;send.disabled=false;back.disabled=false;send.textContent='Send inquiry';}
  });
  show(0,false);
})();
