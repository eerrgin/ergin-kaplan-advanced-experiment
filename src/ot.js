// Small, educational single-operation OT transform for insert/delete operations.
export function transform(op,against){
  if(op.type==="insert"&&against.type==="insert"){
    if(op.pos>against.pos||(op.pos===against.pos&&String(op.client)>String(against.client)))return {...op,pos:op.pos+against.text.length};
    return op;
  }
  if(op.type==="delete"&&against.type==="insert")return {...op,pos:op.pos+(against.pos<=op.pos?against.text.length:0)};
  if(op.type==="insert"&&against.type==="delete"){
    const end=against.pos+against.length;
    return {...op,pos:op.pos>=end?op.pos-against.length:op.pos>against.pos?against.pos:op.pos};
  }
  if(op.type==="delete"&&against.type==="delete"){
    const end=against.pos+against.length;
    const overlap=Math.max(0,Math.min(op.pos+op.length,end)-Math.max(op.pos,against.pos));
    const pos=op.pos>=end?op.pos-against.length:op.pos>against.pos?against.pos:op.pos;
    return {...op,pos,length:Math.max(0,op.length-overlap)};
  }
  return op;
}
export function apply(text,op){
  if(op.type==="insert")return text.slice(0,op.pos)+op.text+text.slice(op.pos);
  if(op.type==="delete")return text.slice(0,op.pos)+text.slice(op.pos+op.length);
  return text;
}
