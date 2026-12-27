Object.defineProperty(globalThis,"b",{get:function(){console.log("getter");try{throw new TypeError("fixed read")}catch(error){console.log(error.message);throw error}}});
