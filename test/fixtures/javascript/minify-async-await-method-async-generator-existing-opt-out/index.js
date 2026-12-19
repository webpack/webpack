var object={async *p(){return await 3}};object.p().next().then(value=>console.log(value.value,value.done));
