export function probe(handler){try{handler(function(){console.log(function(){var missing;return Object.keys({[missing]:1})}())})}catch(error){console.log(error.message)}}
