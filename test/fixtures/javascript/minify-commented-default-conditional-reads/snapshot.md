## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,26] ([26,27] name[27,32] ,[32,33] name[34,37] )[37,38] {[39,40] try[42,45] {[46,47] name[50,57] .[57,58] name[58,61] ([61,62] name[62,67] ,[67,68] name[69,72] ([72,73] )[73,74] )[74,75] ;[75,76] }[78,79] catch[80,85] ([86,87] name[87,88] )[88,89] {[90,91] name[94,101] .[101,102] name[102,105] ([105,106] name[106,111] ,[111,112] name[113,114] .[114,115] name[115,119] )[119,120] ;[120,121] }[123,124] }[125,126] function[127,135] name[136,141] ([141,142] name[142,147] =[148,149] ([150,151] ([151,152] )[152,153] =>[154,156] comment[157,181|159,179|157,159]/* name[182,186] ?[187,188] name[189,190] :[191,192] name[193,194] )[194,195] ([195,196] )[196,197] ,[197,198] name[199,203] =[204,205] num[206,207] )[207,208] {[209,210] return[212,218] name[219,224] ;[224,225] }[226,227] function[228,236] name[237,245] ([245,246] name[246,251] =[252,253] ([254,255] ([255,256] )[256,257] =>[258,260] comment[261,288|263,286|261,263]/* name[289,293] ?[294,295] name[296,297] :[298,299] name[300,301] )[301,302] ([302,303] )[303,304] ,[304,305] name[306,310] =[311,312] num[313,314] )[314,315] {[316,317] return[319,325] name[326,331] ;[331,332] }[333,334] name[335,341] ([341,342] string[342,349|343,348]="legal" ,[349,350] function[351,359] ([360,361] )[361,362] {[363,364] return[365,371] name[372,377] ([377,378] )[378,379] ;[379,380] }[381,382] )[382,383] ;[383,384] name[385,391] ([391,392] string[392,402|393,401]="ordinary" ,[402,403] function[404,412] ([413,414] )[414,415] {[416,417] return[418,424] name[425,433] ([433,434] )[434,435] ;[435,436] }[437,438] )[438,439] ;[439,440] end=441
```

## parses: tree

```
Program[0,441] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="n"
      init: Literal[8,9] value=2 raw="2"
  body[1]: FunctionDeclaration[11,126]
    id: Identifier[20,26] name="report"
    params[0]: Identifier[27,32] name="label"
    params[1]: Identifier[34,37] name="run"
    body: BlockStatement[39,126]
      body: TryStatement[42,124]
        block: BlockStatement[46,79]
          body: ExpressionStatement[50,76]
            expression: CallExpression[50,75]
              callee: MemberExpression[50,61]
                object: Identifier[50,57] name="console"
                property: Identifier[58,61] name="log"
              arguments[0]: Identifier[62,67] name="label"
              arguments[1]: CallExpression[69,74]
                callee: Identifier[69,72] name="run"
        handler: CatchClause[80,124]
          param: Identifier[87,88] name="e"
          body: BlockStatement[90,124]
            body: ExpressionStatement[94,121]
              expression: CallExpression[94,120]
                callee: MemberExpression[94,105]
                  object: Identifier[94,101] name="console"
                  property: Identifier[102,105] name="log"
                arguments[0]: Identifier[106,111] name="label"
                arguments[1]: MemberExpression[113,119]
                  object: Identifier[113,114] name="e"
                  property: Identifier[115,119] name="name"
  body[2]: FunctionDeclaration[127,227]
    id: Identifier[136,141] name="legal"
    params[0]: AssignmentPattern[142,197]
      left: Identifier[142,147] name="first"
      right: CallExpression[150,197]
        callee: ArrowFunctionExpression[151,194] expression
          body: ConditionalExpression[182,194]
            test: Identifier[182,186] name="next"
            consequent: Identifier[189,190] name="n"
            alternate: Identifier[193,194] name="n"
    params[1]: AssignmentPattern[199,207]
      left: Identifier[199,203] name="next"
      right: Literal[206,207] value=0 raw="0"
    body: BlockStatement[209,227]
      body: ReturnStatement[212,225]
        argument: Identifier[219,224] name="first"
  body[3]: FunctionDeclaration[228,334]
    id: Identifier[237,245] name="ordinary"
    params[0]: AssignmentPattern[246,304]
      left: Identifier[246,251] name="first"
      right: CallExpression[254,304]
        callee: ArrowFunctionExpression[255,301] expression
          body: ConditionalExpression[289,301]
            test: Identifier[289,293] name="next"
            consequent: Identifier[296,297] name="n"
            alternate: Identifier[300,301] name="n"
    params[1]: AssignmentPattern[306,314]
      left: Identifier[306,310] name="next"
      right: Literal[313,314] value=0 raw="0"
    body: BlockStatement[316,334]
      body: ReturnStatement[319,332]
        argument: Identifier[326,331] name="first"
  body[4]: ExpressionStatement[335,384]
    expression: CallExpression[335,383]
      callee: Identifier[335,341] name="report"
      arguments[0]: Literal[342,349] value="legal" raw="\"legal\""
      arguments[1]: FunctionExpression[351,382]
        body: BlockStatement[363,382]
          body: ReturnStatement[365,380]
            argument: CallExpression[372,379]
              callee: Identifier[372,377] name="legal"
  body[5]: ExpressionStatement[385,440]
    expression: CallExpression[385,439]
      callee: Identifier[385,391] name="report"
      arguments[0]: Literal[392,402] value="ordinary" raw="\"ordinary\""
      arguments[1]: FunctionExpression[404,438]
        body: BlockStatement[416,438]
          body: ReturnStatement[418,436]
            argument: CallExpression[425,435]
              callee: Identifier[425,433] name="ordinary"
```

## prints {"mode":"beautify"}: code

```
var n = 2;
function report(label, run) {
  try {
    console.log(label, run());
  } catch (e) {
    console.log(label, e.name);
  }
}
function legal(first = (() => next ? n : n)(), next = 0) {
  return first;
}
function ordinary(first = (() => next ? n : n)(), next = 0) {
  return first;
}
report("legal", function () {
  return legal();
});
report("ordinary", function () {
  return ordinary();
});
```

## prints {"mode":"minify"}: code

```
var n=2;function report(label,run){try{console.log(label,run())}catch(e){console.log(label,e.name)}}function legal(first=(()=>next?n:n)(),next=0){return first}function ordinary(first=(()=>next?n:n)(),next=0){return first}report("legal",function(){return legal()});report("ordinary",function(){return ordinary()});
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015}: code

```
var n=2;function report(label,run){try{console.log(label,run())}catch(e){console.log(label,e.name)}}function legal(first=(()=>/*! keep-default-test */next?n:n)(),next=0){return first}function ordinary(first=(next,n),next=0){return first}report(`legal`,function(){return legal()}),report(`ordinary`,function(){return ordinary()});
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all"}}: code

```
var n=2;function report(label,run){try{console.log(label,run())}catch(e){console.log(label,e.name)}}function legal(first=(()=>/*! keep-default-test */next?n:n)(),next=0){return first}function ordinary(first=(()=>/* keep ordinary default */next?n:n)(),next=0){return first}report(`legal`,function(){return legal()}),report(`ordinary`,function(){return ordinary()});
```

## prints {"mode":"copy"}: code

```
var n = 2;
function report(label, run) {
	try {
		console.log(label, run());
	} catch (e) {
		console.log(label, e.name);
	}
}
function legal(first = (() => /*! keep-default-test */ next ? n : n)(), next = 0) {
	return first;
}
function ordinary(first = (() => /* keep ordinary default */ next ? n : n)(), next = 0) {
	return first;
}
report("legal", function () { return legal(); });
report("ordinary", function () { return ordinary(); });

```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
var n=2;function report(label,run){try{console.log(label,run())}catch(e){console.log(label,e.name)}}function legal(first=(()=>/*! keep-default-test */next?n:n)(),next=0){return first}function ordinary(first=(next,n),next=0){return first}report("legal",function(){return legal()}),report("ordinary",function(){return ordinary()});
```

## prints {"mode":"minify","sourceType":"script","compress":{"defaults":false},"mangle":false}: code

```
var n=2;function report(label,run){try{console.log(label,run())}catch(e){console.log(label,e.name)}}function legal(first=(()=>/*! keep-default-test */next?n:n)(),next=0){return first}function ordinary(first=(next,n),next=0){return first}report("legal",function(){return legal()});report("ordinary",function(){return ordinary()});
```

## prints {"mode":"minify","sourceType":"script","compress":false,"mangle":false}: code

```
var n=2;function report(label,run){try{console.log(label,run())}catch(e){console.log(label,e.name)}}function legal(first=(()=>/*! keep-default-test */next?n:n)(),next=0){return first}function ordinary(first=(()=>next?n:n)(),next=0){return first}report("legal",function(){return legal()});report("ordinary",function(){return ordinary()});
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":true}: code

```
var n=2;function report(n,r){try{console.log(n,r())}catch(r){console.log(n,r.name)}}function legal(r=(()=>/*! keep-default-test */e?n:n)(),e=0){return r}function ordinary(r=(e,n),e=0){return r}report("legal",function(){return legal()}),report("ordinary",function(){return ordinary()});
```

## prints {"mode":"minify","sourceType":"script","compress":{"defaults":false},"mangle":true}: code

```
var n=2;function report(n,r){try{console.log(n,r())}catch(r){console.log(n,r.name)}}function legal(r=(()=>/*! keep-default-test */e?n:n)(),e=0){return r}function ordinary(r=(e,n),e=0){return r}report("legal",function(){return legal()});report("ordinary",function(){return ordinary()});
```

## prints {"mode":"minify","sourceType":"script","compress":false,"mangle":true}: code

```
var n=2;function report(n,r){try{console.log(n,r())}catch(r){console.log(n,r.name)}}function legal(r=(()=>/*! keep-default-test */e?n:n)(),e=0){return r}function ordinary(r=(()=>e?n:n)(),e=0){return r}report("legal",function(){return legal()});report("ordinary",function(){return ordinary()});
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":false}: code

```
function report(label,run){try{console.log(label,run())}catch(e){console.log(label,e.name)}}report("legal",function(){return function(first=(()=>/*! keep-default-test */next?2:2)(),next=0){return first}()}),report("ordinary",function(){return function(first=(next,2),next=0){return first}()});
```

## prints {"mode":"minify","sourceType":"module","compress":{"defaults":false},"mangle":false}: code

```
function report(label,run){try{console.log(label,run())}catch(e){console.log(label,e.name)}}report("legal",function(){return function(first=(()=>/*! keep-default-test */next?2:2)(),next=0){return first}()});report("ordinary",function(){return function(first=(next,2),next=0){return first}()});
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true}: code

```
function n(n,r){try{console.log(n,r())}catch(r){console.log(n,r.name)}}n("legal",function(){return function(n=(()=>/*! keep-default-test */r?2:2)(),r=0){return n}()}),n("ordinary",function(){return function(n=(r,2),r=0){return n}()});
```

## prints {"mode":"minify","sourceType":"module","compress":{"defaults":false},"mangle":true}: code

```
function n(n,r){try{console.log(n,r())}catch(r){console.log(n,r.name)}}n("legal",function(){return function(n=(()=>/*! keep-default-test */r?2:2)(),r=0){return n}()});n("ordinary",function(){return function(n=(r,2),r=0){return n}()});
```

## prints {"mode":"minify","sourceType":"module","compress":false,"mangle":true}: code

```
var n=2;function r(n,r){try{console.log(n,r())}catch(r){console.log(n,r.name)}}function e(r=(()=>/*! keep-default-test */e?n:n)(),e=0){return r}function t(r=(()=>e?n:n)(),e=0){return r}r("legal",function(){return e()});r("ordinary",function(){return t()});
```

## prints {"mode":"minify","sourceType":"script","compress":{"inline":false,"reduce_vars":false},"mangle":false,"format":{"comments":"all"},"map":true}: code

```
var n=2;function report(label,run){try{console.log(label,run())}catch(e){console.log(label,e.name)}}function legal(first=(()=>/*! keep-default-test */next?n:n)(),next=0){return first}function ordinary(first=(()=>/* keep ordinary default */next?n:n)(),next=0){return first}report("legal",function(){return legal()}),report("ordinary",function(){return ordinary()});
```

## prints {"mode":"minify","sourceType":"script","compress":{"inline":false,"reduce_vars":false},"mangle":false,"format":{"comments":"all"},"map":true}: map

```
1:0 var  <- 1:0
1:4 n= <- 1:4 n
1:6 2; <- 1:8
1:8 function  <- 2:0
1:17 report( <- 2:9 report
1:24 label, <- 2:16 label
1:30 run){ <- 2:23 run
1:35 try <- 3:1
1:38 { <- 3:5
1:39 console.log( <- 4:2 console
1:51 label, <- 4:14 label
1:57 run())} <- 4:21 run
1:64 catch( <- 5:3
1:70 e){ <- 5:10 e
1:73 console.log( <- 6:2 console
1:85 label, <- 6:14 label
1:91 e.name)}} <- 6:21 e
1:100 function  <- 9:0
1:109 legal( <- 9:9 legal
1:115 first= <- 9:15 first
1:121 (()=>/*! keep-default-test */ <- 9:24
1:150 next? <- 9:55 next
1:155 n: <- 9:62 n
1:157 n)(), <- 9:66 n
1:162 next= <- 9:72 next
1:167 0){ <- 9:79
1:170 return  <- 10:1
1:177 first} <- 10:8 first
1:183 function  <- 12:0
1:192 ordinary( <- 12:9 ordinary
1:201 first= <- 12:18 first
1:207 (()=>/* keep ordinary default */ <- 12:27
1:239 next? <- 12:61 next
1:244 n: <- 12:68 n
1:246 n)(), <- 12:72 n
1:251 next= <- 12:78 next
1:256 0){ <- 12:85
1:259 return  <- 13:1
1:266 first} <- 13:8 first
1:272 report( <- 15:0 report
1:279 "legal", <- 15:7
1:287 function(){ <- 15:16
1:298 return  <- 15:30
1:305 legal()}), <- 15:37 legal
1:315 report( <- 16:0 report
1:322 "ordinary", <- 16:7
1:333 function(){ <- 16:19
1:344 return  <- 16:33
1:351 ordinary()}); <- 16:40 ordinary
```

## prints {"mode":"minify","sourceType":"script","compress":{"inline":false,"reduce_vars":false},"mangle":false,"format":{"comments":"all"}}: code

```
var n=2;function report(label,run){try{console.log(label,run())}catch(e){console.log(label,e.name)}}function legal(first=(()=>/*! keep-default-test */next?n:n)(),next=0){return first}function ordinary(first=(()=>/* keep ordinary default */next?n:n)(),next=0){return first}report("legal",function(){return legal()}),report("ordinary",function(){return ordinary()});
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"inline":false,"reduce_vars":false},"mangle":false,"format":{"comments":"all"},"map":true}: code

```
var n=2;function report(label,run){try{console.log(label,run())}catch(e){console.log(label,e.name)}}function legal(first=(()=>/*! keep-default-test */next?n:n)(),next=0){return first}function ordinary(first=(()=>/* keep ordinary default */next?n:n)(),next=0){return first}report("legal",function(){return legal()}),report("ordinary",function(){return ordinary()});
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"inline":false,"reduce_vars":false},"mangle":false,"format":{"comments":"all"},"map":true}: map

```
1:0 var  <- 1:0
1:4 n= <- 1:4 n
1:6 2; <- 1:8
1:8 function  <- 2:0
1:17 report( <- 2:9 report
1:24 label, <- 2:16 label
1:30 run){ <- 2:23 run
1:35 try <- 3:1
1:38 { <- 3:5
1:39 console.log( <- 4:2 console
1:51 label, <- 4:14 label
1:57 run())} <- 4:21 run
1:64 catch( <- 5:3
1:70 e){ <- 5:10 e
1:73 console.log( <- 6:2 console
1:85 label, <- 6:14 label
1:91 e.name)}} <- 6:21 e
1:100 function  <- 9:0
1:109 legal( <- 9:9 legal
1:115 first= <- 9:15 first
1:121 (()=>/*! keep-default-test */ <- 9:24
1:150 next? <- 9:55 next
1:155 n: <- 9:62 n
1:157 n)(), <- 9:66 n
1:162 next= <- 9:72 next
1:167 0){ <- 9:79
1:170 return  <- 10:1
1:177 first} <- 10:8 first
1:183 function  <- 12:0
1:192 ordinary( <- 12:9 ordinary
1:201 first= <- 12:18 first
1:207 (()=>/* keep ordinary default */ <- 12:27
1:239 next? <- 12:61 next
1:244 n: <- 12:68 n
1:246 n)(), <- 12:72 n
1:251 next= <- 12:78 next
1:256 0){ <- 12:85
1:259 return  <- 13:1
1:266 first} <- 13:8 first
1:272 report( <- 15:0 report
1:279 "legal", <- 15:7
1:287 function(){ <- 15:16
1:298 return  <- 15:30
1:305 legal()}), <- 15:37 legal
1:315 report( <- 16:0 report
1:322 "ordinary", <- 16:7
1:333 function(){ <- 16:19
1:344 return  <- 16:33
1:351 ordinary()}); <- 16:40 ordinary
```

## prints {"mode":"minify","sourceType":"script","module":true,"compress":{"inline":false,"reduce_vars":false},"mangle":false,"format":{"comments":"all"},"map":true}: code

```
var n=2;function report(label,run){try{console.log(label,run())}catch(e){console.log(label,e.name)}}function legal(first=(()=>/*! keep-default-test */next?n:n)(),next=0){return first}function ordinary(first=(()=>/* keep ordinary default */next?n:n)(),next=0){return first}report("legal",function(){return legal()}),report("ordinary",function(){return ordinary()});
```

## prints {"mode":"minify","sourceType":"script","module":true,"compress":{"inline":false,"reduce_vars":false},"mangle":false,"format":{"comments":"all"},"map":true}: map

```
1:0 var  <- 1:0
1:4 n= <- 1:4 n
1:6 2; <- 1:8
1:8 function  <- 2:0
1:17 report( <- 2:9 report
1:24 label, <- 2:16 label
1:30 run){ <- 2:23 run
1:35 try <- 3:1
1:38 { <- 3:5
1:39 console.log( <- 4:2 console
1:51 label, <- 4:14 label
1:57 run())} <- 4:21 run
1:64 catch( <- 5:3
1:70 e){ <- 5:10 e
1:73 console.log( <- 6:2 console
1:85 label, <- 6:14 label
1:91 e.name)}} <- 6:21 e
1:100 function  <- 9:0
1:109 legal( <- 9:9 legal
1:115 first= <- 9:15 first
1:121 (()=>/*! keep-default-test */ <- 9:24
1:150 next? <- 9:55 next
1:155 n: <- 9:62 n
1:157 n)(), <- 9:66 n
1:162 next= <- 9:72 next
1:167 0){ <- 9:79
1:170 return  <- 10:1
1:177 first} <- 10:8 first
1:183 function  <- 12:0
1:192 ordinary( <- 12:9 ordinary
1:201 first= <- 12:18 first
1:207 (()=>/* keep ordinary default */ <- 12:27
1:239 next? <- 12:61 next
1:244 n: <- 12:68 n
1:246 n)(), <- 12:72 n
1:251 next= <- 12:78 next
1:256 0){ <- 12:85
1:259 return  <- 13:1
1:266 first} <- 13:8 first
1:272 report( <- 15:0 report
1:279 "legal", <- 15:7
1:287 function(){ <- 15:16
1:298 return  <- 15:30
1:305 legal()}), <- 15:37 legal
1:315 report( <- 16:0 report
1:322 "ordinary", <- 16:7
1:333 function(){ <- 16:19
1:344 return  <- 16:33
1:351 ordinary()}); <- 16:40 ordinary
```

## prints {"mode":"minify","sourceType":"module","compress":{"inline":false,"reduce_vars":false},"mangle":false,"format":{"comments":"all"},"map":true}: code

```
function report(label,run){try{console.log(label,run())}catch(e){console.log(label,e.name)}}function legal(first=(()=>/*! keep-default-test */next?2:2)(),next=0){return first}function ordinary(first=(()=>/* keep ordinary default */next?2:2)(),next=0){return first}report("legal",function(){return legal()}),report("ordinary",function(){return ordinary()});
```

## prints {"mode":"minify","sourceType":"module","compress":{"inline":false,"reduce_vars":false},"mangle":false,"format":{"comments":"all"},"map":true}: map

```
1:0 function  <- 2:0
1:9 report( <- 2:9 report
1:16 label, <- 2:16 label
1:22 run){ <- 2:23 run
1:27 try <- 3:1
1:30 { <- 3:5
1:31 console.log( <- 4:2 console
1:43 label, <- 4:14 label
1:49 run())} <- 4:21 run
1:56 catch( <- 5:3
1:62 e){ <- 5:10 e
1:65 console.log( <- 6:2 console
1:77 label, <- 6:14 label
1:83 e.name)}} <- 6:21 e
1:92 function  <- 9:0
1:101 legal( <- 9:9 legal
1:107 first= <- 9:15 first
1:113 (()=>/*! keep-default-test */ <- 9:24
1:142 next? <- 9:55 next
1:147 2: <- 1:8
1:149 2)(), <- 1:8
1:154 next= <- 9:72 next
1:159 0){ <- 9:79
1:162 return  <- 10:1
1:169 first} <- 10:8 first
1:175 function  <- 12:0
1:184 ordinary( <- 12:9 ordinary
1:193 first= <- 12:18 first
1:199 (()=>/* keep ordinary default */ <- 12:27
1:231 next? <- 12:61 next
1:236 2: <- 1:8
1:238 2)(), <- 1:8
1:243 next= <- 12:78 next
1:248 0){ <- 12:85
1:251 return  <- 13:1
1:258 first} <- 13:8 first
1:264 report( <- 15:0 report
1:271 "legal", <- 15:7
1:279 function(){ <- 15:16
1:290 return  <- 15:30
1:297 legal()}), <- 15:37 legal
1:307 report( <- 16:0 report
1:314 "ordinary", <- 16:7
1:325 function(){ <- 16:19
1:336 return  <- 16:33
1:343 ordinary()}); <- 16:40 ordinary
```

## prints {"mode":"minify","sourceType":"module","compress":{"inline":false,"reduce_vars":false},"mangle":false,"format":{"comments":"all"}}: code

```
function report(label,run){try{console.log(label,run())}catch(e){console.log(label,e.name)}}function legal(first=(()=>/*! keep-default-test */next?2:2)(),next=0){return first}function ordinary(first=(()=>/* keep ordinary default */next?2:2)(),next=0){return first}report("legal",function(){return legal()}),report("ordinary",function(){return ordinary()});
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{"inline":false,"reduce_vars":false},"mangle":false,"format":{"comments":"all"},"map":true}: code

```
function report(label,run){try{console.log(label,run())}catch(e){console.log(label,e.name)}}function legal(first=(()=>/*! keep-default-test */next?2:2)(),next=0){return first}function ordinary(first=(()=>/* keep ordinary default */next?2:2)(),next=0){return first}report("legal",function(){return legal()}),report("ordinary",function(){return ordinary()});
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{"inline":false,"reduce_vars":false},"mangle":false,"format":{"comments":"all"},"map":true}: map

```
1:0 function  <- 2:0
1:9 report( <- 2:9 report
1:16 label, <- 2:16 label
1:22 run){ <- 2:23 run
1:27 try <- 3:1
1:30 { <- 3:5
1:31 console.log( <- 4:2 console
1:43 label, <- 4:14 label
1:49 run())} <- 4:21 run
1:56 catch( <- 5:3
1:62 e){ <- 5:10 e
1:65 console.log( <- 6:2 console
1:77 label, <- 6:14 label
1:83 e.name)}} <- 6:21 e
1:92 function  <- 9:0
1:101 legal( <- 9:9 legal
1:107 first= <- 9:15 first
1:113 (()=>/*! keep-default-test */ <- 9:24
1:142 next? <- 9:55 next
1:147 2: <- 1:8
1:149 2)(), <- 1:8
1:154 next= <- 9:72 next
1:159 0){ <- 9:79
1:162 return  <- 10:1
1:169 first} <- 10:8 first
1:175 function  <- 12:0
1:184 ordinary( <- 12:9 ordinary
1:193 first= <- 12:18 first
1:199 (()=>/* keep ordinary default */ <- 12:27
1:231 next? <- 12:61 next
1:236 2: <- 1:8
1:238 2)(), <- 1:8
1:243 next= <- 12:78 next
1:248 0){ <- 12:85
1:251 return  <- 13:1
1:258 first} <- 13:8 first
1:264 report( <- 15:0 report
1:271 "legal", <- 15:7
1:279 function(){ <- 15:16
1:290 return  <- 15:30
1:297 legal()}), <- 15:37 legal
1:307 report( <- 16:0 report
1:314 "ordinary", <- 16:7
1:325 function(){ <- 16:19
1:336 return  <- 16:33
1:343 ordinary()}); <- 16:40 ordinary
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{"inline":false,"reduce_vars":false},"mangle":false,"format":{"comments":"all"},"map":true}: code

```
function report(label,run){try{console.log(label,run())}catch(e){console.log(label,e.name)}}function legal(first=(()=>/*! keep-default-test */next?2:2)(),next=0){return first}function ordinary(first=(()=>/* keep ordinary default */next?2:2)(),next=0){return first}report("legal",function(){return legal()}),report("ordinary",function(){return ordinary()});
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{"inline":false,"reduce_vars":false},"mangle":false,"format":{"comments":"all"},"map":true}: map

```
1:0 function  <- 2:0
1:9 report( <- 2:9 report
1:16 label, <- 2:16 label
1:22 run){ <- 2:23 run
1:27 try <- 3:1
1:30 { <- 3:5
1:31 console.log( <- 4:2 console
1:43 label, <- 4:14 label
1:49 run())} <- 4:21 run
1:56 catch( <- 5:3
1:62 e){ <- 5:10 e
1:65 console.log( <- 6:2 console
1:77 label, <- 6:14 label
1:83 e.name)}} <- 6:21 e
1:92 function  <- 9:0
1:101 legal( <- 9:9 legal
1:107 first= <- 9:15 first
1:113 (()=>/*! keep-default-test */ <- 9:24
1:142 next? <- 9:55 next
1:147 2: <- 1:8
1:149 2)(), <- 1:8
1:154 next= <- 9:72 next
1:159 0){ <- 9:79
1:162 return  <- 10:1
1:169 first} <- 10:8 first
1:175 function  <- 12:0
1:184 ordinary( <- 12:9 ordinary
1:193 first= <- 12:18 first
1:199 (()=>/* keep ordinary default */ <- 12:27
1:231 next? <- 12:61 next
1:236 2: <- 1:8
1:238 2)(), <- 1:8
1:243 next= <- 12:78 next
1:248 0){ <- 12:85
1:251 return  <- 13:1
1:258 first} <- 13:8 first
1:264 report( <- 15:0 report
1:271 "legal", <- 15:7
1:279 function(){ <- 15:16
1:290 return  <- 15:30
1:297 legal()}), <- 15:37 legal
1:307 report( <- 16:0 report
1:314 "ordinary", <- 16:7
1:325 function(){ <- 16:19
1:336 return  <- 16:33
1:343 ordinary()}); <- 16:40 ordinary
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false,"format":{"comments":"all"}}: code

```
var n=2;function report(label,run){try{console.log(label,run())}catch(e){console.log(label,e.name)}}function legal(first=(()=>/*! keep-default-test */next?n:n)(),next=0){return first}function ordinary(first=(()=>/* keep ordinary default */next?n:n)(),next=0){return first}report("legal",function(){return legal()}),report("ordinary",function(){return ordinary()});
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":false,"format":{"comments":"all"}}: code

```
function report(label,run){try{console.log(label,run())}catch(e){console.log(label,e.name)}}report("legal",function(){return function(first=(()=>/*! keep-default-test */next?2:2)(),next=0){return first}()}),report("ordinary",function(){return function(first=(()=>/* keep ordinary default */next?2:2)(),next=0){return first}()});
```
