const url='https://tcmqpfstducfjteaggzy.supabase.co';
const key='sb_publishable_27heEkqj_SFvwHUnVjp6eA_rMT-WSf0';
async function db(path,{method='GET',body,secret=false,token}={}){const k=secret?process.env.SUPABASE_SECRET_KEY:key;if(!k)throw Error('Server not configured');const r=await fetch(url+'/rest/v1/'+path,{method,headers:{apikey:k,...(token?{Authorization:'Bearer '+token}:k.startsWith('eyJ')?{Authorization:'Bearer '+k}:{}),'Content-Type':'application/json',Prefer:'return=representation'},body:body===undefined?undefined:JSON.stringify(body)});if(!r.ok)throw Error('Database request failed');return r.json()}
module.exports={db};
