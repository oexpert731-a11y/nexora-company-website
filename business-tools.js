/* NEXORA Business Tools — local browser utilities. No external requests or storage. */
(function(){
  "use strict";
  const $ = id => document.getElementById(id);
  const val = id => ($(id)?.value ?? "").trim();
  const num = id => Number(val(id));
  const currency = id => val(id) || "USD";
  const money = (n, code) => new Intl.NumberFormat("en-US",{style:"currency",currency:code,maximumFractionDigits:2}).format(Number(n)||0);
  function copyText(text,status){
    if(!text){if(status)status.textContent="Nothing to copy yet.";return;}
    const fallback=()=>{
      const t=document.createElement("textarea");t.value=text;t.setAttribute("readonly","");t.style.position="fixed";t.style.opacity="0";document.body.appendChild(t);t.select();
      let ok=false;try{ok=document.execCommand("copy");}catch(e){ok=false;}t.remove();
      if(status)status.textContent=ok?"Copied. Ready to paste.":"Copy was blocked. Please select the result and copy it manually.";
    };
    if(navigator.clipboard?.writeText){navigator.clipboard.writeText(text).then(()=>{if(status)status.textContent="Copied. Ready to paste.";}).catch(fallback);}
    else fallback();
  }
  function valid(form,status){
    if(!form.checkValidity()){form.reportValidity();if(status)status.textContent="Please correct the highlighted fields before calculating.";return false;}
    return true;
  }
  function clearOutput(ids,buttonId,statusId,message){
    ids.forEach(id=>{if($(id))$(id).value="";});
    if(buttonId&&$(buttonId))$(buttonId).disabled=true;
    if(statusId&&$(statusId))$(statusId).textContent=message;
  }

  const quote=$("nexora-quote-form");
  if(quote){
    const calc=()=>{
      const status=$("quote-status");
      if(!valid(quote,status))return;
      const qty=num("quote-qty"),rate=num("quote-rate"),discount=num("quote-discount"),tax=num("quote-tax"),code=currency("quote-currency");
      const subtotal=qty*rate,discountValue=subtotal*discount/100,taxable=subtotal-discountValue,taxValue=taxable*tax/100,total=taxable+taxValue;
      $("quote-result").value="Subtotal: "+money(subtotal,code)+"\nDiscount ("+discount+"%): −"+money(discountValue,code)+"\nTaxable amount: "+money(taxable,code)+"\nTax ("+tax+"%): "+money(taxValue,code)+"\nTOTAL ESTIMATE: "+money(total,code);
      $("quote-copy").disabled=false;
      $("quote-copy").dataset.text="QUOTATION ESTIMATE\nClient: "+(val("quote-client")||"Not specified")+"\nService / item: "+(val("quote-service")||"Not specified")+"\nQuantity: "+qty+" × "+money(rate,code)+"\nCurrency: "+code+"\n"+$("quote-result").value+"\n\nThis is an estimate, not an invoice or tax determination. Confirm scope, applicable taxes, payment terms and validity with the client.";
      if(status)status.textContent="Estimate updated. Confirm the currency, tax rate and commercial terms before sharing.";
    };
    quote.addEventListener("submit",e=>{e.preventDefault();calc();});
    quote.addEventListener("input",()=>{$("quote-copy").disabled=true;$("quote-status").textContent="Inputs changed. Recalculate before copying.";});
    $("quote-copy")?.addEventListener("click",()=>copyText($("quote-copy").dataset.text,$("quote-status")));
    quote.addEventListener("reset",()=>setTimeout(()=>clearOutput(["quote-result"],"quote-copy","quote-status","Form cleared. Enter values and calculate again."),0));
  }

  const social=$("nexora-social-form");
  if(social){
    social.addEventListener("submit",e=>{
      e.preventDefault();if(!valid(social,$("social-status")))return;
      const business=val("social-business"),offer=val("social-offer"),audience=val("social-audience"),benefit=val("social-benefit"),proof=val("social-proof"),cta=val("social-goal"),tone=val("social-tone"),platform=val("social-platform");
      const lines=[];
      if(tone==="professional")lines.push(business+" | "+offer);
      else lines.push(business+" — "+offer);
      lines.push("");
      if(audience)lines.push("For "+audience+", "+offer.toLowerCase()+" may be worth exploring.");
      else lines.push("Looking for information about "+offer+"?");
      if(benefit)lines.push(benefit);
      if(proof)lines.push("More details: "+proof);
      lines.push("");
      if(cta)lines.push(cta);
      else lines.push("Message us to learn more.");
      if(platform==="facebook")lines.push("","#SmallBusiness #CustomerExperience");
      if(platform==="instagram")lines.push("","#SmallBusiness #LocalBusiness #CustomerExperience");
      $("social-result").value=lines.join("\n");
      $("social-copy").disabled=false;
      $("social-status").textContent="Draft created from your inputs. No business claims were added unless you supplied them; verify all details before publishing.";
    });
    $("social-copy")?.addEventListener("click",()=>copyText(val("social-result"),$("social-status")));
    social.addEventListener("input",()=>{$("social-copy").disabled=true;if($("social-result").value)$("social-status").textContent="Inputs changed. Create the draft again before copying.";});
    social.addEventListener("reset",()=>setTimeout(()=>clearOutput(["social-result"],"social-copy","social-status","Form cleared. No information is sent or saved."),0));
  }

  const meeting=$("nexora-meeting-form");
  if(meeting){
    meeting.addEventListener("submit",e=>{
      e.preventDefault();if(!valid(meeting,$("meeting-status")))return;
      const lines=val("meeting-notes").split(/\n+/).map(x=>x.trim()).filter(Boolean);
      const groups={decisions:[],actions:[],blockers:[],risks:[],owners:[],due:[],other:[]};
      lines.forEach(line=>{
        const m=line.match(/^(decision|action|todo|to-do|task|blocker|risk|owner|due|note)\s*:\s*(.*)$/i);
        if(!m){groups.other.push(line);return;}
        const key=m[1].toLowerCase();
        if(key==="decision")groups.decisions.push(m[2]);
        else if(["action","todo","to-do","task"].includes(key))groups.actions.push(m[2]);
        else if(key==="blocker")groups.blockers.push(m[2]);
        else if(key==="risk")groups.risks.push(m[2]);
        else if(key==="owner")groups.owners.push(m[2]);
        else if(key==="due")groups.due.push(m[2]);
        else groups.other.push(m[2]);
      });
      const section=(title,items,empty)=>title+"\n"+(items.length?items.map(x=>"• "+x).join("\n"):empty);
      $("meeting-result").value="MEETING RECORD\n"+(val("meeting-title")||"Untitled meeting")+"\n\n"+
        section("DECISIONS",groups.decisions,"No decision tagged.")+"\n\n"+
        section("ACTIONS",groups.actions,"No action tagged.")+"\n\n"+
        section("OWNERS",groups.owners,"No owner tagged.")+"\n\n"+
        section("DUE DATES",groups.due,"No due date tagged.")+"\n\n"+
        section("BLOCKERS",groups.blockers,"No blocker tagged.")+"\n\n"+
        section("RISKS",groups.risks,"No risk tagged.")+
        (groups.other.length?"\n\nOTHER NOTES\n"+groups.other.map(x=>"• "+x).join("\n"):"");
      $("meeting-copy").disabled=false;
      $("meeting-status").textContent="Notes grouped by the labels you entered. The tool does not infer missing owners, dates or decisions.";
    });
    $("meeting-copy")?.addEventListener("click",()=>copyText(val("meeting-result"),$("meeting-status")));
    meeting.addEventListener("input",()=>{$("meeting-copy").disabled=true;if($("meeting-result").value)$("meeting-status").textContent="Notes changed. Organize them again before copying.";});
    meeting.addEventListener("reset",()=>setTimeout(()=>clearOutput(["meeting-result"],"meeting-copy","meeting-status","Form cleared. No information is sent or saved."),0));
  }

  const roi=$("nexora-roi-form");
  if(roi){
    const calc=()=>{
      if(!valid(roi,$("roi-status")))return;
      const tasks=num("roi-tasks"),mins=num("roi-minutes"),days=num("roi-days"),save=num("roi-save"),rate=num("roi-rate"),code=currency("roi-currency");
      const baseline=tasks*mins/60*days,hours=baseline*save/100,value=hours*rate;
      $("roi-result").value="Current manual workload: "+baseline.toFixed(1)+" hours / month\nPotential time released: "+hours.toFixed(1)+" hours / month\nIllustrative labour value: "+money(value,code)+" / month\n\nAssumed reduction: "+save+"%\nCalculation: "+tasks+" tasks/day × "+mins+" minutes × "+days+" working days × "+save+"%.";
      $("roi-status").textContent="Scenario estimate only—not guaranteed cash savings. Validate task volumes, time per task, achievable reduction and actual labour cost with measured data.";
    };
    roi.addEventListener("submit",e=>{e.preventDefault();calc();});
    roi.addEventListener("input",()=>{$("roi-status").textContent="Inputs changed. Update the estimate to recalculate.";});
    roi.addEventListener("reset",()=>setTimeout(()=>{$("roi-result").value="";$("roi-status").textContent="Form cleared. Enter assumptions and update the estimate.";},0));
    calc();
  }
})();