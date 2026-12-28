## tokenizes: tokens

```
length 67063, sha256 77f4950dcd97dae5
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] ,[18,19] name[19,20] =[20,21] num[21,22] ,[22,23] name[23,24] =[24,25] function[25,33] ([33,34] )[34,35] {[35,36] }[36,37] ;[
…
] name[65710,65711] </>/<=/>=[65711,65712] num[65712,65713] )[65713,65714] break[65714,65719] }[65719,65720] while[65720,65725] ([65725,65726] null[65726,65730] )[65730,65731] }[65731,65732] end=65732
```

## parses: tree

```
length 69422, sha256 9f54aa1dcddc1a07
Program[0,65732] sourceType="module"
  body[0]: FunctionDeclaration[0,65633]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,65633]
      body[0]: VariableDeclaration[13,38] kind="var"
 
…
  argument: Identifier[65710,65711] name="i"
              right: Literal[65712,65713] value=1 raw="1"
            consequent: BreakStatement[65714,65719]
        test: Literal[65726,65730] raw="null"
```

## prints {"mode":"beautify"}: code

```
length 65849, sha256 5a62902c1076e8d7
function f() {
  var p, i = 0, h = function () {};
  do {
    var c = h;
    console.log(p === c);
    p = c;
    if (++i > 1) break;
  } while (
    /()()()()()()()()()()()()()()()()()()()()()()()()(
…
()()()()()()()()()()()()()()()()()()()/
  );
}
function g() {
  var p, i = 0, h = function () {};
  do {
    var c = h;
    console.log(p === c);
    p = c;
    if (++i > 1) break;
  } while (null);
}
```

## prints {"mode":"minify"}: code

```
length 65732, sha256 147c043dd47d49c0
function f(){var p,i=0,h=function(){};do{var c=h;console.log(p===c);p=c;if(++i>1)break}while(/()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()
…
()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()/)}function g(){var p,i=0,h=function(){};do{var c=h;console.log(p===c);p=c;if(++i>1)break}while(null)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
length 65728, sha256 c9c1c03284f45112
function f(){var p,i=0,h=function(){};do{var c=h;console.log(p===c),p=c;if(++i>1)break}while(/()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()
…
()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()/)}function g(){var p,i=0;do{var c=function(){};console.log(p===c),p=c;if(++i>1)break}while(null)}
```

## prints {"mode":"copy"}: code

```
length 65732, sha256 147c043dd47d49c0
function f(){var p,i=0,h=function(){};do{var c=h;console.log(p===c);p=c;if(++i>1)break}while(/()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()
…
()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()/)}function g(){var p,i=0,h=function(){};do{var c=h;console.log(p===c);p=c;if(++i>1)break}while(null)}
```
