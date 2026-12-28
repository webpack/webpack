var box={get value(){record("getter");return function(a,b){return a+b}}};console.log(box.value((record("left"),1),(record("right"),2)));
