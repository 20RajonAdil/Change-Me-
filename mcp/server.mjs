// MCP (stdio) server: lets an AI read and rewrite your Change Me data. Needs GH_TOKEN.
import {createInterface} from 'node:readline';
const U='https://api.github.com/repos/20RajonAdil/change-me-data/contents/data.json',H={Authorization:'Bearer '+process.env.GH_TOKEN};
const get=async()=>{const r=await fetch(U,{headers:H});if(!r.ok)throw Error('GitHub '+r.status);return r.json()};
const tools=[{name:'get_data',description:'Read habits, days, slips and notes',inputSchema:{type:'object'}},
{name:'set_data',description:'Replace the whole data JSON. Read first.',inputSchema:{type:'object',properties:{data:{type:'object'}},required:['data']}}];
async function call({name,arguments:a}){const f=await get();if(name=='get_data')return Buffer.from(f.content,'base64').toString();
const d=a.data;if(!d?.habits||!d.days||!d.slips||!d.notes)throw Error('data needs start, habits, days, slips, notes');
const r=await fetch(U,{method:'PUT',headers:H,body:JSON.stringify({message:'AI edit',sha:f.sha,content:Buffer.from(JSON.stringify(d,null,1)).toString('base64')})});if(!r.ok)throw Error('GitHub '+r.status);return 'Saved'}
createInterface({input:process.stdin}).on('line',async l=>{const m=JSON.parse(l);if(m.id===undefined)return;let result;
if(m.method=='initialize')result={protocolVersion:m.params.protocolVersion,capabilities:{tools:{}},serverInfo:{name:'change-me',version:'1'}};
else if(m.method=='tools/list')result={tools};
else if(m.method=='tools/call')try{result={content:[{type:'text',text:await call(m.params)}]}}catch(e){result={isError:true,content:[{type:'text',text:e.message}]}}
else result={};console.log(JSON.stringify({jsonrpc:'2.0',id:m.id,result}))});
