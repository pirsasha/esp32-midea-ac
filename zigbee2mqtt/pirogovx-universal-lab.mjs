// Candidate addition to official pirogovx.ts; old ZB-MIDEA-AC unchanged.
import * as exposes from 'zigbee-herdsman-converters/lib/exposes';
const ids=[0xf100,0xf101,0xf102,0xf103,0xf104,0xf105,0xf106];
const key='occupied_heating_setpoint';
const modes={off:[0,0],auto:[1,1],cool:[2,3],heat:[3,4],fan_only:[4,7],dry:[5,8]};
const fans={auto:[6,5],low:[7,1],medium:[8,2],high:[9,3]};
const has=(mask,bit)=>(mask&(1<<bit))!==0;
const available=(d,t)=>Object.keys(t).filter(k=>has(d.transport,t[k][0]));
const reverse=(t,v)=>Object.keys(t).find(k=>t[k][1]===v);
export function decodeDescriptor(a){
 const [version,native,transport,min,max,step,profile]=ids.map(i=>a[i]);
 if(![1,2,3,4,5,6].includes(version)||!Number.isInteger(native)||native<0||native>(version===6?0x7fffffff:0x07ffffff)||!Number.isInteger(transport)||transport<0||(transport>(version===6?0x7fffffff:0x07ffffff)||(transport&~(version===1?0x7ff:version===6?0x7fcfffff:0x07cfffff))!==0)||(transport&native)!==transport||!has(transport,0)||!has(transport,10)||(!has(transport,2)&&!has(transport,3)))return null;
 if(![min,max,step].every(Number.isInteger)||min<0||max>255||min>=max||step<1||(max-min)%step!==0||typeof profile!=='string'||!/^[-a-zA-Z0-9_.]{1,64}$/.test(profile))return null;
 return {version,native,transport,min,max,step,profile};
}
function descriptor(device){const d=device?.meta?.pirogovxDescriptor;return d&&decodeDescriptor(Object.fromEntries(ids.map((id,i)=>[id,d[['version','native','transport','min','max','step','profile'][i]]])));}
async function refresh(device){const ep=device.getEndpoint(1);const d=ep?.supportsInputCluster('genAnalogValue')&&ep.supportsInputCluster('genAnalogInput')?decodeDescriptor(await ep.read('genAnalogInput',ids)):null;const previous=descriptor(device);
if(!d||previous?.version!==d.version||previous?.profile!==d.profile)delete device.meta.pirogovxSensors;
device.meta.pirogovxDescriptor=d||null;await device.save();return d;}
function legal(d,v){return !!d&&Number.isInteger(v)&&v>=d.min&&v<=d.max&&(v-d.min)%d.step===0;}
const target={cluster:'genAnalogValue',type:['attributeReport','readResponse'],convert:(_m,msg)=>{const v=msg.data.presentValue;if(legal(descriptor(msg.device),v))return {[key]:v};}};
const thermostat={cluster:'hvacThermostat',type:['attributeReport','readResponse'],convert:(_m,msg)=>{const d=descriptor(msg.device);if(!d)return;const result={};const mode=reverse(modes,msg.data.systemMode);if(mode&&available(d,modes).includes(mode))result.system_mode=mode;const t=msg.data.localTemp;if(Number.isInteger(t)&&t!==-32768)result.local_temperature=t/100;return result;}};
const fan={cluster:'hvacFanCtrl',type:['attributeReport','readResponse'],convert:(_m,msg)=>{const d=descriptor(msg.device),v=reverse(fans,msg.data.fanMode);if(d&&!(d.version>=2&&has(d.transport,11))&&v&&available(d,fans).includes(v))return {fan_mode:v};}};
const setTarget={key:[key],convertSet:async(entity,_key,value,meta)=>{if(!legal(descriptor(meta.device),value))throw Error('Unsupported target for detected AC');await entity.write('genAnalogValue',{presentValue:value});},convertGet:async entity=>{await entity.read('genAnalogValue',['presentValue']);}};
function enumControl(property,cluster,attr,table){return {key:[property],convertSet:async(entity,_key,v,meta)=>{const d=descriptor(meta.device);if(!d||typeof v!=='string'||!available(d,table).includes(v))throw Error('Unsupported '+property);await entity.write(cluster,{[attr]:table[v][1]});},convertGet:async entity=>{await entity.read(cluster,[attr]);}};}
// v2: explicit UINT8 extension IDs on the existing Analog Value cluster.
const extendedFans=['auto','low','medium','high','turbo','low_medium','medium_high','quiet'];
const fanChoices=d=>['auto',...(has(d.transport,29)?['quiet']:[]),'low',...(has(d.transport,27)?['low_medium']:[]),'medium',...(has(d.transport,28)?['medium_high']:[]),'high','turbo'];
const options=(d,choices)=>choices.filter(([,bit])=>bit===null||has(d.transport,bit)).map(([name])=>name);
const swingChoices=d=>['off',...(has(d.transport,12)?['vertical']:[]),...(has(d.transport,13)?['horizontal']:[]),...(has(d.transport,12)&&has(d.transport,13)?['both']:[])];
const presetChoices=d=>options(d,[['none',null],['turbo',14],['eco',15],['sleep',16],['quiet',17],['heat_8',18]]);
const specs=[
 {id:0xf110,key:'swing_mode',values:['off','vertical','horizontal','both'],enabled:d=>has(d.transport,12)||has(d.transport,13),choices:swingChoices},
 {id:0xf111,key:'preset',values:['none','turbo','eco','sleep','quiet','heat_8'],enabled:d=>[14,15,16,17,18].some(b=>has(d.transport,b)),choices:presetChoices},
 {id:0xf112,key:'display',values:['OFF','ON'],enabled:d=>has(d.transport,19),binary:true},
 {id:0xf113,key:'sleep',values:['OFF','ON'],enabled:d=>has(d.transport,22),binary:true},
 {id:0xf114,key:'eco',values:['OFF','ON'],enabled:d=>has(d.transport,23),binary:true},
 {id:0xf115,key:'health',values:['OFF','ON'],enabled:d=>has(d.transport,24),binary:true},
 {id:0xf116,key:'vertical_position',values:['center','max_up','up','down','max_down','health_up','health_down','auto'],enabled:d=>has(d.transport,25)},
 {id:0xf117,key:'horizontal_position',values:['center','max_left','left','right','max_right','auto'],enabled:d=>has(d.transport,26)},
 {id:0xf118,key:'fan_mode',values:extendedFans,enabled:d=>has(d.transport,11),choices:fanChoices},
 {id:0xf119,key:'anti_mildew',values:['OFF','ON'],enabled:d=>d.version>=6&&has(d.transport,30),binary:true},
];
const extras=d=>d?.version>=2?specs.filter(x=>x.enabled(d)):[];
const permitted=(d,s)=>s.choices?s.choices(d):s.values;
const extReport={cluster:'genAnalogValue',type:['attributeReport','readResponse'],convert:(_m,msg)=>{
 const d=descriptor(msg.device),out={};
 for(const spec of extras(d)){const raw=msg.data[spec.id];const value=Number.isInteger(raw)?spec.values[raw]:undefined;if(value!==undefined&&permitted(d,spec).includes(value))out[spec.key]=value;}
 if(Object.keys(out).length)return out;
}};
const extControls=specs.filter(s=>s.key!=='fan_mode').map(spec=>({
 key:[spec.key],
 convertSet:async(entity,_key,value,meta)=>{
  const d=descriptor(meta.device);
  if(!extras(d).includes(spec)||!permitted(d,spec).includes(value))throw Error('Unsupported '+spec.key+' for detected AC');
  await entity.write('genAnalogValue',{[spec.id]:{value:spec.values.indexOf(value),type:0x20}});
 },
 convertGet:async(entity,_key,meta)=>{
  const d=descriptor(meta.device);if(!extras(d).includes(spec))throw Error('Unsupported '+spec.key);
  await entity.read('genAnalogValue',[spec.id]);
 },
}));
const standardFan=enumControl('fan_mode','hvacFanCtrl','fanMode',fans);
const fanControl={key:['fan_mode'],convertSet:async(entity,k,v,meta)=>{
 const d=descriptor(meta.device);
 if(d?.version>=2&&has(d.transport,11)){if(!fanChoices(d).includes(v))throw Error('Unsupported fan mode');await entity.write('genAnalogValue',{[0xf118]:{value:extendedFans.indexOf(v),type:0x20}});}
 else await standardFan.convertSet(entity,k,v,meta);
},convertGet:async(entity,k,meta)=>{const d=descriptor(meta.device);if(d?.version>=2&&has(d.transport,11))await entity.read('genAnalogValue',[0xf118]);else await standardFan.convertGet(entity,k,meta);}};
const measurements=[
 {id:0xf120,key:'outdoor_temperature',unit:'°C',scale:100,min:-27315,max:32767},
 {id:0xf121,key:'indoor_coil_temperature',unit:'°C',scale:100,min:-27315,max:32767},
 {id:0xf122,key:'outdoor_coil_temperature',unit:'°C',scale:100,min:-27315,max:32767},
 {id:0xf123,key:'compressor_exhaust_temperature',unit:'°C',scale:100,min:-27315,max:32767},
 {id:0xf124,key:'compressor_frequency',unit:'Hz',scale:1,min:0,max:255},
 {id:0xf125,key:'indoor_fan_rpm',unit:'rpm',scale:1,min:0,max:65535},
 {id:0xf126,key:'energy',unit:'kWh',scale:100,min:0,max:2147483647},
];
function knownMeasurements(device,d=descriptor(device)){
 const m=device?.meta?.pirogovxSensors;
 return d?.version>=3&&m?.profile===d.profile&&Number.isInteger(m.mask)&&m.mask>=0&&m.mask<128?m.mask:0;
}
async function ingestMeasurements(device,data,notify){
 const d=descriptor(device);if(!(d?.version>=3))return;
 const before=knownMeasurements(device,d);let mask=before;const result={};
 for(const [i,spec] of measurements.entries()){
  if(!Object.prototype.hasOwnProperty.call(data,spec.id))continue;
  const raw=data[spec.id];
  if(Number.isInteger(raw)&&raw>=spec.min&&raw<=spec.max){
   mask|=1<<i;result[spec.key]=raw/spec.scale;
  }else if((raw===-2147483648||raw===null)&&has(mask,i)){result[spec.key]=null;}
 }
 if(mask!==before){
  device.meta.pirogovxSensors={profile:d.profile,mask};
  await device.save();notify?.();
 }
 if(Object.keys(result).length)return result;
}
const telemetryReport={cluster:'genAnalogInput',type:['attributeReport','readResponse'],convert:async(_m,msg,_publish,_options,meta)=>ingestMeasurements(msg.device,msg.data,meta?.deviceExposesChanged)};
const telemetryGet={key:measurements.map(x=>x.key),convertGet:async(entity,key,meta)=>{
 const spec=measurements.find(x=>x.key===key);const d=descriptor(meta.device);
 if(!(d?.version>=3)||!spec||!has(knownMeasurements(meta.device,d),measurements.indexOf(spec)))throw Error('Measurement unavailable');
 await entity.read('genAnalogInput',[spec.id]);
}};
// Private attributes are polled, never Configure Reporting'ed. Keep one
// non-overlapping timer per device; stop on converter shutdown.
const polling=new Map();
async function pollPrivate(device,notify){
 const d=descriptor(device),ep=device.getEndpoint(1);if(!d||!ep)return;
 const groups=[
  ['genAnalogValue',['presentValue',...extras(d).map(x=>x.id)]],
  ['hvacThermostat',['systemMode','localTemp']],
 ];
 if(available(d,fans).length&&!(d.version>=2&&has(d.transport,11)))groups.push(['hvacFanCtrl',['fanMode']]);
 if(d.version>=3)groups.push(['genAnalogInput',measurements.map(x=>x.id)]);
 for(const [cluster,ids] of groups)for(let i=0;i<ids.length;i+=4){
  const data=await ep.read(cluster,ids.slice(i,i+4));
  if(cluster==='genAnalogInput')await ingestMeasurements(device,data,notify);
 }
}
function stopPoll(id){const p=polling.get(id);if(p){clearTimeout(p.timer);polling.delete(id);}}
function startPoll(device,notify){
 const id=device.ieeeAddr;if(!id||polling.has(id))return;
 const p={};polling.set(id,p);
 const tick=async()=>{
  try{await pollPrivate(device,notify);}catch{/* unavailable; no optimistic values */}
  if(polling.get(id)===p)p.timer=setTimeout(tick,15000).unref();
 };
 p.timer=setTimeout(tick,5000).unref();
}
const ea=exposes.access;
export default {
 fingerprint:[{modelID:'Universal-AC',manufacturerName:'PirogovX'}],model:'PirogovX-Universal-AC',vendor:'PirogovX',description:'Profile-aware universal AC controller (candidate)',
 fromZigbee:[target,thermostat,fan,extReport,telemetryReport],toZigbee:[setTarget,enumControl('system_mode','hvacThermostat','systemMode',modes),fanControl,...extControls,telemetryGet,{key:['local_temperature'],convertGet:async entity=>{await entity.read('hvacThermostat',['localTemp']);}}],
 exposes:device=>{const d=descriptor(device);if(!d)return [];const result=exposes.presets.climate().withSetpoint(key,d.min,d.max,d.step,ea.ALL).withLocalTemperature(ea.STATE_GET).withSystemMode(available(d,modes),ea.ALL);const speeds=d.version>=2&&has(d.transport,11)?fanChoices(d):available(d,fans);
 if(speeds.length)result.withFanMode(speeds,ea.ALL);
 const out=[result];
 for(const spec of extras(d)){
  if(spec.key==='fan_mode')continue;
  const values=permitted(d,spec);
  if(spec.key==='swing_mode')result.withSwingMode(values,ea.ALL);
  else if(spec.key==='preset')result.withPreset(values);
  else if(spec.binary)out.push(exposes.presets.binary(spec.key,ea.ALL,'ON','OFF'));
  else out.push(exposes.presets.enum(spec.key,ea.ALL,values));
 }
 for(const [i,spec] of measurements.entries())if(has(knownMeasurements(device,d),i))
  out.push(exposes.presets.numeric(spec.key,ea.STATE_GET).withUnit(spec.unit).withDescription('Observed AC telemetry'));
 return out;},
 configure:async(device)=>{
  const d=await refresh(device);
  if(!d)throw Error('Valid PirogovX descriptor required; interview new firmware');
  await pollPrivate(device);
 },
 onEvent:async event=>{
  if(event.type==='stop'){stopPoll(event.data.ieeeAddr);return;}
  if(!['deviceAnnounce','start','deviceJoined'].includes(event.type))return;
  const {device,deviceExposesChanged,options}=event.data;
  if(options?.disabled){stopPoll(device.ieeeAddr);return;}
  const before=JSON.stringify(descriptor(device));
  if(event.type!=='start'||!descriptor(device)){
   try{await refresh(device);}catch{device.meta.pirogovxDescriptor=null;await device.save();}
  }
  if(before!==JSON.stringify(descriptor(device)))deviceExposesChanged?.();
  startPoll(device,deviceExposesChanged);
 },
};
