var seed=3;
function laterRead(){let x=seed,y={valueOf(){x=1}},z=x;return[y==1,z,x]}
function effectfulStore(){let x=seed,y={valueOf(){x=console.log("store")}},z=x;return[y==1,z]}
function extraProperty(){let x=seed,y={extra:console.log("allocation"),valueOf(){x=1}},z=x;return[y==1,z]}
function earlyCall(){let x=seed,y={valueOf(){x=1}};y.valueOf();let z=x;return[y==1,z]}
function returnsCell(){let x=seed,y={valueOf(){x=1;return x}},z=x;return[y==1,z]}
function arrowValue(){let x=seed,y={valueOf:()=>{x=1}},z=x;return[y==1,z]}
function repeatedStore(){let x=seed,y={valueOf(){x=1;x=2}},z=x;return[y==1,z]}
console.log(laterRead().join(","),effectfulStore().join(","),extraProperty().join(","),earlyCall().join(","),returnsCell().join(","),arrowValue().join(","),repeatedStore().join(","));
