const lines = [];
const log = (value) => lines.push(value);
const shapes = [function (){L:do{for(var x of [1,2]){log('in');continue L;}log('bad')}while(false);log('end')},
function (){L:do{for(var x of [1,2]){log('in');continue L}}while(false);log('end')},
function (){L:do{try{for(var x of [1,2]){log('in');continue L}log('bad')}catch(e){log(e)}}while(false);log('end')},
function (){L:do{for(var x of [1,2]){try{log('in');continue L}finally{log('f')}log('bad1')}log('bad')}while(false)},
function (){L:do{for(var i=0;i<2;i++){log(i);continue L}log('bad')}while(false);log('end')},
function (n){L:do{for(var i=0;i<2;i++){log(i);if(n)continue L}log('mid')}while(false);log('end')},
function (n){L:do{for(var i=0;i<2;i++){log(i);if(n)break L}log('mid')}while(false);log('end')},
function (){L:for(var j=0;j<2;j++){for(var x of [1,2]){log(x);continue L}log('bad')}},
function (n){L:while(true){for(var i=0;i<2;i++){log(i);if(n&&n--)continue L}log('mid');break}log('end')},
function (n){L:for(;;){for(var x of[1,2]){log(x);if(n){n=0;continue L}}log('mid');break}log('end')},
function (n){L:for(;;){for(var x of[1,2]){log(x);if(n){n=0;continue L}}log('mid');break L}log('end')},
function (n){L:do{for(var x of[1,2]){log(x);if(n){n=0;continue L}}log('mid');break}while(log('t'));log('end')},
function (n){L:do{for(var x of[1,2]){log(x);if(n){n=0;continue L}}log('mid');break L}while(log('t')||1);log('end')},
function (n){A:B:do{for(var x of[1,2]){log(x);if(n)continue A;else continue B}log('mid')}while(false);log('end')},
function (n){A:do{B:do{for(var x of[1,2]){log(x);if(n)continue A;else continue B}log('mid')}while(false);log('b')}while(false);log('end')},
function (n){L:do{switch(n){case 1:log('one');continue L;default:for(;;){log('d');continue L}}log('mid')}while(false);log('end')},
function (n){(()=>{L:do{for(var x of[1,2]){log(x);continue L}log('mid')}while(false);log('end')})()},
function (n){L:do{(()=>{L:for(var x of[1,2]){log(x);continue L}log('mid')})()}while(false);log('end')},
function (n){L:do{log('a');do{if(n)continue L;log('b')}while(false);log('c')}while(false);log('end')},
function (n){L:do{while(1){if(n)continue L;break}log('c')}while(0);log('end')}];
for (const shape of shapes) {
lines.length = 0;
shape(1);
shape(0);
console.log(lines.join());
}
