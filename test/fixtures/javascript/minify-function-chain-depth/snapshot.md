## tokenizes: tokens

```
length 11148, sha256 0ace0ca6b5f45cd3
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[15,18] name[19,22] =[23,24] [[25,26] ][26,27] ;[27,28] function[29,37] name[38,43] ([43,44] name[44,49] )[49,50] {[51,52] name[53,56] .[56,57] name[
…
 name[2385,2388] ([2388,2389] name[2389,2392] .[2392,2393] name[2393,2397] ([2397,2398] )[2398,2399] )[2399,2400] ;[2400,2401] }[2402,2403] )[2403,2404] ([2404,2405] )[2405,2406] ;[2406,2407] end=2407
```

## parses: tree

```
length 34600, sha256 26ad02d640f14fe0
Program[0,2407] sourceType="module"
  body: ExpressionStatement[0,2407]
    expression: CallExpression[0,2406]
      callee: FunctionExpression[1,2403]
        body: BlockStatement[13,2403]
          
…
: CallExpression[2389,2399]
                callee: MemberExpression[2389,2397]
                  object: Identifier[2389,2392] name="log"
                  property: Identifier[2393,2397] name="join"
```

## prints {"mode":"beautify"}: code

```
length 3166, sha256 a6b053b31a12686e
(
  function () {
    var log = [];
    function step0(value) {
      log.push(value);
    }
    function step1(value) {
      log.push(value);
      step0(value + 1);
    }
    function step2(value) 
…
alue + 1);
    }
    function tail(value) {
      log.push(value);
    }
    function pong(value) {
      tail(value);
      if (value < 3) ping(value + 1);
    }
    console.log(log.join());
  }
)();
```

## prints {"mode":"minify"}: code

```
length 2094, sha256 592f049a556bc5b1
(function(){var log=[];function step0(value){log.push(value)}function step1(value){log.push(value);step0(value+1)}function step2(value){log.push(value);step1(value+1)}function step3(value){log.push(va
…
e){log.push(value)}function ping(value){leaf(value);if(value<3)pong(value+1)}function tail(value){log.push(value)}function pong(value){tail(value);if(value<3)ping(value+1)}console.log(log.join())})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
length 1493, sha256 eee5ef60ab6085c5
!function(){var log=[];function step2(value){log.push(value),function(value){log.push(value),function(value){log.push(value)}(value+1)}(value+1)}!function(value){log.push(value),function(value){log.pu
…
(value+1)}(value+1)}(value+1)}(value+1)}(value+1)}(value+1)}(value+1)}(value+1)}(value+1)}(value+1)}(value+1)}(value+1)}(value+1)}(value+1)}(value+1)}(value+1)}(log.length),console.log(log.join())}();
```

## prints {"mode":"copy"}: code

```
length 2407, sha256 78db8bc4bd78d4f7
(function () {
var log = [];
function step0(value) { log.push(value);  }
function step1(value) { log.push(value); step0(value + 1); }
function step2(value) { log.push(value); step1(value + 1); }
funct
…
g(value) { leaf(value); if (value < 3) pong(value + 1); }
function tail(value) { log.push(value); }
function pong(value) { tail(value); if (value < 3) ping(value + 1); }
console.log(log.join());
})();
```
