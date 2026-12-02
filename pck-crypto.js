// Public browser download encryption. The runtime key is intentionally client-visible.
// It deters casual archive extraction; it is not DRM or access control.
(()=>{
 const encodedKey="3Rw1dFnxGnYW3EujXTNZXKhWr1A+anFeXH4edG1BNJM=";
 const expectedKeyId="67d34570739ca3eb";
 let keyPromise=null;
 const bytes=value=>Uint8Array.from(atob(value),c=>c.charCodeAt(0));
 const hex=value=>Array.from(new Uint8Array(value),x=>x.toString(16).padStart(2,'0')).join('');
 window.decryptVerdanskPckPart=async function(data,part,manifest){
  if(manifest.encryption?.algorithm!=='AES-256-GCM'||manifest.encryption.version!==1||manifest.encryption.key_id!==expectedKeyId)throw Error('Unsupported game-data encryption');
  if(data.byteLength!==part.size||hex(await crypto.subtle.digest('SHA-256',data))!==part.sha256)throw Error('Game-data integrity check failed');
  if(!keyPromise)keyPromise=crypto.subtle.importKey('raw',bytes(encodedKey),'AES-GCM',false,['decrypt']);
  const plain=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(part.iv),additionalData:bytes(part.aad),tagLength:128},await keyPromise,data));
  if(plain.byteLength!==part.plain_size||hex(await crypto.subtle.digest('SHA-256',plain))!==part.plain_sha256)throw Error('Decrypted game-data integrity check failed');
  return plain;
 };
})();
