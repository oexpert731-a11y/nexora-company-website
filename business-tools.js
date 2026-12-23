/* NEXORA Business Tools — browser-only utilities. No external requests or storage. */
(function(){
  const $ = id => document.getElementById(id);
  const val = id => ($(id)?.value || "").trim();
  const money = n => new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(Number(n)||0);
  function copyText(text,status){
    if(!text){if(status)status.textContent="Nothing to copy yet.";return;}
    if(navigator.clipboard?.writeText){navigator.clipboard.writeText(text).then(()=>{if(status)status.textContent="Copied. Ready to paste.";}).catch(()=>fallbackCopy(text,status));}
    else fallbackCopy(text,status);
  }
  function fallbackCopy(text,status){
    const t=document.createElement("textarea");t.value=text;t.style.position="fixed";t.style.opacity="0";document.body.appendChild(t);t.select();
    try{document.execCommand("copy");if(status)status.textContent="Copied. Ready to paste.";}catch(e){if(status)status.textContent="Select and copy the text manually.";}t.remove();
  }
  const quote=$("nexora-quote-form");
  if(quote){
    const calc=()=>{
      const qty=Math.max(1,Math.min(10000,Number(val("quote-qty"))||1));
      const rate=Math.max(0,Number(val("quote-rate"))||0);
      const discount=Math.max(0,Math.min(100,Number(val("quote-discount"))||0));
      const tax=Math.max(0,Math.min(100,Number(val("quote-tax"))||0));
      const subtotal=qty*rate, discountValue=subtotal*discount/100, taxable=subtotal-discountValue, taxValue=taxable*tax/100, total=taxable+taxValue;
      $("quote-result").textContent="Subtotal: "+money(subtotal)+"\nDiscount ("+discount+"%): −"+money(discountValue)+"\nTax ("+tax+"%): "+money(taxValue)+"\nTOTAL: "+money(total);
      $("quote-copy").disabled=false;
      $("quote-copy").dataset.text="Quotation estimate — "+(val("quote-client")||"Client")+
        "\nService: "+(val("quote-service")||"Service")+
        "\nQuantity: "+qty+" × "+money(rate)+"\n"+$("quote-result").textContent+
        "\n\nPrepared as an estimate. Final scope, tax treatment and terms to be confirmed.";
    };
    quote.addEventListener("input",calc);quote.addEventListener("submit",e=>{e.preventDefault();calc();});
    $("quote-copy")?.addEventListener("click",()=>copyText($("quote-copy").dataset.text,$("quote-status")));
    calc();
  }
  const social=$("nexora-social-form");
  if(social){
    social.addEventListener("submit",e=>{
      e.preventDefault();
      const business=val("social-business")||"Our business",offer=val("social-offer")||"our service",audience=val("social-audience")||"local customers",tone=val("social-tone")||"friendly";
      const goal=val("social-goal")||"invite enquiries";
      const draft=tone==="professional"
        ? business+" | "+offer+"\n\nDesigned for "+audience+". We focus on clear information, dependable service and a straightforward customer experience.\n\n"+goal+". Contact us to learn more.\n\n#SmallBusiness #CustomerExperience"
        : business+" ✨\n\nLooking for "+offer+"? We help "+audience+" make the next step simple.\n\n"+goal+" — send us a message and let’s talk!\n\n#SmallBusiness #LocalBusiness";
      $("social-result").value=draft;$("social-copy").disabled=false;$("social-status").textContent="Draft prepared. Review claims and details before publishing.";
    });
    $("social-copy")?.addEventListener("click",()=>copyText(val("social-result"),$("social-status")));
    social.addEventListener("reset",()=>setTimeout(()=>{$("social-result").value="";$("social-copy").disabled=true;$("social-status").textContent="No information is sent or saved.";},0));
  }
  const meeting=$("nexora-meeting-form");
  if(meeting){
    meeting.addEventListener("submit",e=>{
      e.preventDefault();
      const lines=val("meeting-notes").split(/\n+/).map(x=>x.trim()).filter(Boolean);
      const actions=lines.filter(x=>/^(action|todo|to-do|task)\s*:/i.test(x));
      const decisions=lines.filter(x=>/^decision\s*:/i.test(x));
      const blockers=lines.filter(x=>/^(blocker|risk)\s*:/i.test(x));
      const other=lines.filter(x=>!(/^(action|todo|to-do|task|decision|blocker|risk)\s*:/i.test(x)));
      $("meeting-result").value=
        "MEETING SUMMARY\n"+(val("meeting-title")||"Untitled meeting")+
        "\n\nDECISIONS\n"+(decisions.length?decisions.map(x=>"• "+x.replace(/^decision\s*:/i,"").trim()).join("\n"):"No lines tagged Decision:")+
        "\n\nACTIONS\n"+(actions.length?actions.map(x=>"☐ "+x.replace(/^(action|todo|to-do|task)\s*:/i,"").trim()).join("\n"):"No lines tagged Action:")+
        "\n\nBLOCKERS / RISKS\n"+(blockers.length?blockers.map(x=>"• "+x.replace(/^(blocker|risk)\s*:/i,"").trim()).join("\n"):"None tagged.")+
        (other.length?"\n\nOTHER NOTES\n"+other.map(x=>"• "+x).join("\n"):"");
      $("meeting-copy").disabled=false;$("meeting-status").textContent="Notes organized using the labels you supplied. No AI interpretation is performed.";
    });
    $("meeting-copy")?.addEventListener("click",()=>copyText(val("meeting-result"),$("meeting-status")));
    meeting.addEventListener("reset",()=>setTimeout(()=>{$("meeting-result").value="";$("meeting-copy").disabled=true;$("meeting-status").textContent="No information is sent or saved.";},0));
  }
  const roi=$("nexora-roi-form");
  if(roi){
    const calc=()=>{
      const tasks=Math.max(0,Number(val("roi-tasks"))||0),mins=Math.max(0,Number(val("roi-minutes"))||0),days=Math.max(0,Number(val("roi-days"))||0),rate=Math.max(0,Number(val("roi-rate"))||0),save=Math.max(0,Math.min(100,Number(val("roi-save"))||0));
      const hours=tasks*mins/60*days*save/100, value=hours*rate;
      $("roi-result").textContent="Estimated time saved: "+hours.toFixed(1)+" hours / month\nEstimated labour value: "+money(value)+" / month\n\nCalculation: "+tasks+" tasks/day × "+mins+" min × "+days+" days × "+save+"% potential reduction.";
      $("roi-status").textContent="Planning estimate only. Actual savings depend on workflow design, adoption and measured results.";
    };
    roi.addEventListener("input",calc);roi.addEventListener("submit",e=>{e.preventDefault();calc();});calc();
  }
})();
