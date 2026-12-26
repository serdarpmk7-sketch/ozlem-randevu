// Firebase proje kimliği (gizli değildir). Boşken link özelliği kapalı durur.
const PROJE='ozlem-randevu';
const KOK=()=>`https://firestore.googleapis.com/v1/projects/${PROJE}/databases/(default)/documents`,TAKVIM=()=>KOK()+'/acik/takvim';
const KAT=t=>KOK()+'/katalog?pageSize=12&orderBy='+encodeURIComponent('t desc')+(t?'&pageToken='+encodeURIComponent(t):'');
const katOku=d=>{const f=d.fields||{};return{id:d.name.split('/').pop(),ad:f.ad?.stringValue||'',fiyat:+(f.fiyat?.integerValue||0),t:+(f.t?.integerValue||0),r:/^[A-Za-z0-9+/=]+$/.test(f.r?.stringValue||'')?f.r.stringValue:''}};
const katResim=k=>'data:image/jpeg;base64,'+k.r;
