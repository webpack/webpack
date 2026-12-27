export function probe(handler){try{handler(function(){var picked="matched";console.log(picked)})}catch(error){console.log(error.message)}}
