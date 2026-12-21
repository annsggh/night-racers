// Low-volume soundtrack, routed through the same audio bus as race effects.
window.createRaceMusic=function(url){
  let pending=null,buffer=null,retryAfter=0,source=null,offset=0,startAt=0,target=null;
  function prepare(ctx){
    if(!ctx||buffer||pending||Date.now()<retryAfter)return;
    pending=fetch(url).then(r=>{if(!r.ok)throw Error('Music not available');return r.arrayBuffer()})
      .then(data=>ctx.decodeAudioData(data)).then(decoded=>{if(decoded.duration>0)buffer=decoded})
      .catch(()=>{retryAfter=Date.now()+15000}).finally(()=>{pending=null});
  }
  function stop(ctx,reset=false){
    if(source){
      const {node,gain}=source;
      if(!reset)offset=(offset+Math.max(0,ctx.currentTime-startAt))%buffer.duration;
      source=null;target=null;
      try{gain.gain.setTargetAtTime(0,ctx.currentTime,.009);node.stop(ctx.currentTime+.035)}catch(e){}
    }
    if(reset)offset=0;
  }
  function update(ctx,out,playing,reset,duck){
    if(!playing||!ctx||!out||ctx.state!=='running'||!buffer){stop(ctx,reset);return false}
    const level=duck?.105:.29;
    if(!source){
      const node=ctx.createBufferSource(), gain=ctx.createGain();
      node.buffer=buffer;node.loop=true;node.connect(gain);gain.connect(out);
      gain.gain.value=0;gain.gain.setTargetAtTime(level,ctx.currentTime,.035);
      node.onended=()=>{node.disconnect();gain.disconnect()};
      startAt=ctx.currentTime;
      try{node.start(startAt,offset%buffer.duration)}catch(e){node.disconnect();gain.disconnect();return false}
      source={node,gain};target=level;
    }else if(target!==level){
      source.gain.gain.setTargetAtTime(level,ctx.currentTime,.055);target=level;
    }
    return true;
  }
  return {prepare,update};
};
