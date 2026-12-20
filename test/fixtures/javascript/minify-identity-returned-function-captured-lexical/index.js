const id=x=>x;let outer=7;function run(outer){return id(x=>x+outer)(1)}console.log(run(3));
