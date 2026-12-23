// Minimal vector-clock utilities; timestamps are deliberately not used for ordering.
export function tick(clock,device){return {...clock,[device]:(clock[device]||0)+1}}
export function compare(a={},b={}){let less=false,greater=false;for(const id of new Set([...Object.keys(a),...Object.keys(b)])){const x=a[id]||0,y=b[id]||0;if(x<y)less=true;if(x>y)greater=true}return less&&greater?"concurrent":less?"before":greater?"after":"equal"}
export function merge(a={},b={}){const out={...a};for(const [k,v] of Object.entries(b))out[k]=Math.max(out[k]||0,v);return out}