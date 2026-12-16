// Luceli's XV: Google Sheet receiver for BOTH forms.
//  - Save-the-date addresses  -> the FIRST tab of the Sheet (unchanged behavior)
//  - Invitation RSVPs (type "rsvp") -> a tab named "RSVP" (created automatically on the first RSVP)
// Keep the address tab as the first tab in the Sheet.

function reply(s){return ContentService.createTextOutput(JSON.stringify({status:s})).setMimeType(ContentService.MimeType.JSON);}

function doPost(e){
  try{
    var d=JSON.parse(e.postData.contents);
    if(d.hp||(d.t&&d.t<5000)) return reply('ok');            // spam bots: pretend it worked
    if(d.type==='rsvp') return saveRsvp(d);
    return saveAddress(d);
  }catch(err){return reply('error');}
}

// ----- Save-the-date mailing addresses (same as before) -----
function saveAddress(d){
  var lock=LockService.getScriptLock(); lock.waitLock(10000);
  try{
    var sh=SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    sh.getRange('B:J').setNumberFormat('@');
    var key=function(n,s,z){return [n,s,z].join('|').toLowerCase().replace(/\s+/g,' ').trim();};
    var k=key(d.name,d.street1,d.zip), rows=sh.getDataRange().getValues();
    for(var i=1;i<rows.length;i++){ if(key(rows[i][1],rows[i][2],rows[i][6])===k) return reply('duplicate'); }
    sh.appendRow([new Date(),d.name,d.street1,d.street2,d.city,d.state,d.zip,d.country,d.note,d.phone]);
    return reply('ok');
  }finally{lock.releaseLock();}
}

// ----- Invitation RSVPs -----
// Columns: Timestamp, Name, Attending, Guests, Guest names, Phone, Message, Language
// A duplicate = same name (ignoring capitals/extra spaces) + same phone digits.
function saveRsvp(d){
  var lock=LockService.getScriptLock(); lock.waitLock(10000);
  try{
    var ss=SpreadsheetApp.getActiveSpreadsheet(), sh=ss.getSheetByName('RSVP');
    if(!sh){
      sh=ss.insertSheet('RSVP', ss.getSheets().length);
      sh.appendRow(['Timestamp','Name','Attending','Guests','Guest names','Phone','Message','Language']);
      sh.setFrozenRows(1); sh.getRange('1:1').setFontWeight('bold');
    }
    sh.getRange('B:C').setNumberFormat('@'); sh.getRange('E:H').setNumberFormat('@');
    var nm=function(s){return String(s||'').toLowerCase().replace(/\s+/g,' ').trim();};
    var ph=function(s){var x=String(s||'').replace(/\D/g,''); return x.length===11&&x.charAt(0)==='1'?x.slice(1):x;};
    var kn=nm(d.name), kp=ph(d.phone), rows=sh.getDataRange().getValues();
    for(var i=1;i<rows.length;i++){ if(nm(rows[i][1])===kn&&ph(rows[i][5])===kp) return reply('duplicate'); }
    var yes=d.attending==='yes';
    sh.appendRow([new Date(), d.name, yes?'Yes':'No', yes?(parseInt(d.guests,10)||1):0, d.guestNames||'', d.phone, d.message||'', d.lang==='es'?'Español':'English']);
    return reply('ok');
  }finally{lock.releaseLock();}
}

function doGet(){return ContentService.createTextOutput("RSVP endpoint is working");}
