export function probe(e){try{e(function(){console.log("matched")})}catch(e){console.log(e.message)}}
