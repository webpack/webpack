function run(a) {
	if (delete (a += 1));
	else console.log("never");
	console.log(a);
}
run(1);

let config=3;try{let noncallable=0;noncallable(function(a,b,c,d,e,f,g,h){console.log(config,a,b,c,d,e,f,g,h)})}catch(error){console.log("quoted",error.name,error.message)}
