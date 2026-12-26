## tokenizes: tokens

```
name[0,7] .[7,8] name[8,23] =[24,25] function[26,34] ([35,36] name[36,40] )[40,41] {[42,43] name[45,52] .[52,53] name[53,56] ([56,57] string[57,65|58,64]="before" )[65,66] ;[66,67] var[69,72] name[73,77] =[78,79] name[80,84] ([84,85] )[85,86] ,[86,87] name[90,96] =[97,98] name[99,106] .[106,107] name[107,110] ([110,111] string[111,121|112,120]="var-tail" )[121,122] ;[122,123] name[125,132] .[132,133] name[133,136] ([136,137] name[137,141] ,[141,142] name[143,147] )[147,148] ;[148,149] name[151,158] .[158,159] name[159,162] ([162,163] string[163,172|164,171]="between" )[172,173] ;[173,174] name[176,179] name[180,187] =[188,189] name[190,197] .[197,198] name[198,201] ([201,202] string[202,212|203,211]="let-head" )[212,213] ,[213,214] name[217,221] =[222,223] name[224,228] ([228,229] )[229,230] ;[230,231] name[233,240] .[240,241] name[241,244] ([244,245] name[245,249] ,[249,250] name[251,255] )[255,256] ;[256,257] }[258,259] ;[259,260] name[261,268] .[268,269] name[269,284] ([284,285] function[285,293] ([294,295] )[295,296] {[297,298] name[300,307] .[307,308] name[308,311] ([311,312] string[312,318|313,317]="read" )[318,319] ;[319,320] return[322,328] num[329,330] ;[330,331] }[332,333] )[333,334] ;[334,335] delete[336,342] name[343,350] .[350,351] name[351,366] ;[366,367] end=368
```

## parses: tree

```
Program[0,368] sourceType="module"
  body[0]: ExpressionStatement[0,260]
    expression: AssignmentExpression[0,259] operator="="
      left: MemberExpression[0,23]
        object: Identifier[0,7] name="console"
        property: Identifier[8,23] name="checkMixedEdges"
      right: FunctionExpression[26,259]
        params: Identifier[36,40] name="read"
        body: BlockStatement[42,259]
          body[0]: ExpressionStatement[45,67]
            expression: CallExpression[45,66]
              callee: MemberExpression[45,56]
                object: Identifier[45,52] name="console"
                property: Identifier[53,56] name="log"
              arguments: Literal[57,65] value="before" raw="\"before\""
          body[1]: VariableDeclaration[69,123] kind="var"
            declarations[0]: VariableDeclarator[73,86]
              id: Identifier[73,77] name="kept"
              init: CallExpression[80,86]
                callee: Identifier[80,84] name="read"
            declarations[1]: VariableDeclarator[90,122]
              id: Identifier[90,96] name="unused"
              init: CallExpression[99,122]
                callee: MemberExpression[99,110]
                  object: Identifier[99,106] name="console"
                  property: Identifier[107,110] name="log"
                arguments: Literal[111,121] value="var-tail" raw="\"var-tail\""
          body[2]: ExpressionStatement[125,149]
            expression: CallExpression[125,148]
              callee: MemberExpression[125,136]
                object: Identifier[125,132] name="console"
                property: Identifier[133,136] name="log"
              arguments[0]: Identifier[137,141] name="kept"
              arguments[1]: Identifier[143,147] name="kept"
          body[3]: ExpressionStatement[151,174]
            expression: CallExpression[151,173]
              callee: MemberExpression[151,162]
                object: Identifier[151,158] name="console"
                property: Identifier[159,162] name="log"
              arguments: Literal[163,172] value="between" raw="\"between\""
          body[4]: VariableDeclaration[176,231] kind="let"
            declarations[0]: VariableDeclarator[180,213]
              id: Identifier[180,187] name="ignored"
              init: CallExpression[190,213]
                callee: MemberExpression[190,201]
                  object: Identifier[190,197] name="console"
                  property: Identifier[198,201] name="log"
                arguments: Literal[202,212] value="let-head" raw="\"let-head\""
            declarations[1]: VariableDeclarator[217,230]
              id: Identifier[217,221] name="held"
              init: CallExpression[224,230]
                callee: Identifier[224,228] name="read"
          body[5]: ExpressionStatement[233,257]
            expression: CallExpression[233,256]
              callee: MemberExpression[233,244]
                object: Identifier[233,240] name="console"
                property: Identifier[241,244] name="log"
              arguments[0]: Identifier[245,249] name="held"
              arguments[1]: Identifier[251,255] name="held"
  body[1]: ExpressionStatement[261,335]
    expression: CallExpression[261,334]
      callee: MemberExpression[261,284]
        object: Identifier[261,268] name="console"
        property: Identifier[269,284] name="checkMixedEdges"
      arguments: FunctionExpression[285,333]
        body: BlockStatement[297,333]
          body[0]: ExpressionStatement[300,320]
            expression: CallExpression[300,319]
              callee: MemberExpression[300,311]
                object: Identifier[300,307] name="console"
                property: Identifier[308,311] name="log"
              arguments: Literal[312,318] value="read" raw="\"read\""
          body[1]: ReturnStatement[322,331]
            argument: Literal[329,330] value=7 raw="7"
  body[2]: ExpressionStatement[336,367]
    expression: UnaryExpression[336,366] prefix operator="delete"
      argument: MemberExpression[343,366]
        object: Identifier[343,350] name="console"
        property: Identifier[351,366] name="checkMixedEdges"
```

## prints {"mode":"beautify"}: code

```
console.checkMixedEdges = function (read) {
  console.log("before");
  var kept = read(), unused = console.log("var-tail");
  console.log(kept, kept);
  console.log("between");
  let ignored = console.log("let-head"), held = read();
  console.log(held, held);
};
console.checkMixedEdges(function () {
  console.log("read");
  return 7;
});
delete console.checkMixedEdges;
```

## prints {"mode":"minify"}: code

```
console.checkMixedEdges=function(read){console.log("before");var kept=read(),unused=console.log("var-tail");console.log(kept,kept);console.log("between");let ignored=console.log("let-head"),held=read();console.log(held,held)};console.checkMixedEdges(function(){console.log("read");return 7});delete console.checkMixedEdges;
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"sourceType":"script","module":false}: code

```
console.checkMixedEdges=function(read){console.log("before");var kept=read();console.log("var-tail"),console.log(kept,kept),console.log("between"),console.log("let-head");let held=read();console.log(held,held)},console.checkMixedEdges(function(){return console.log("read"),7}),delete console.checkMixedEdges;
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"sourceType":"module","module":true}: code

```
console.checkMixedEdges=function(e){console.log("before");var o=e();console.log("var-tail"),console.log(o,o),console.log("between"),console.log("let-head");let l=e();console.log(l,l)},console.checkMixedEdges(function(){return console.log("read"),7}),delete console.checkMixedEdges;
```

## prints {"mode":"copy"}: code

```
console.checkMixedEdges = function (read) {
	console.log("before");
	var kept = read(),
		unused = console.log("var-tail");
	console.log(kept, kept);
	console.log("between");
	let ignored = console.log("let-head"),
		held = read();
	console.log(held, held);
};
console.checkMixedEdges(function () {
	console.log("read");
	return 7;
});
delete console.checkMixedEdges;

```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"sourceType":"script","module":false}: code

```
console.checkMixedEdges=function(e){console.log("before");var o=e();console.log("var-tail"),console.log(o,o),console.log("between"),console.log("let-head");let l=e();console.log(l,l)},console.checkMixedEdges(function(){return console.log("read"),7}),delete console.checkMixedEdges;
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"sourceType":"module","module":true}: code

```
console.checkMixedEdges=function(read){console.log("before");var kept=read();console.log("var-tail"),console.log(kept,kept),console.log("between"),console.log("let-head");let held=read();console.log(held,held)},console.checkMixedEdges(function(){return console.log("read"),7}),delete console.checkMixedEdges;
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"sourceType":"module","module":true,"map":true}: code

```
console.checkMixedEdges=function(read){console.log("before");var kept=read();console.log("var-tail"),console.log(kept,kept),console.log("between"),console.log("let-head");let held=read();console.log(held,held)},console.checkMixedEdges(function(){return console.log("read"),7}),delete console.checkMixedEdges;
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"sourceType":"module","module":true,"map":true}: map

```
1:0 console.checkMixedEdges= <- 1:0 console
1:24 function( <- 1:26
1:33 read){ <- 1:36 read
1:39 console.log( <- 2:1 console
1:51 "before"); <- 2:13
1:61 var  <- 3:1
1:65 kept= <- 3:5 kept
1:70 read(); <- 3:12 read
1:77 console.log( <- 4:11 console
1:89 "var-tail"), <- 4:23
1:101 console.log( <- 5:1 console
1:113 kept, <- 5:13 kept
1:118 kept), <- 5:19 kept
1:124 console.log( <- 6:1 console
1:136 "between"), <- 6:13
1:147 console.log( <- 7:15 console
1:159 "let-head"); <- 7:27
1:171 let  <- 7:1
1:175 held= <- 8:2 held
1:180 read(); <- 8:9 read
1:187 console.log( <- 9:1 console
1:199 held, <- 9:13 held
1:204 held)}, <- 9:19 held
1:211 console.checkMixedEdges( <- 11:0 console
1:235 function(){ <- 11:24
1:246 return  <- 13:1
1:253 console.log( <- 12:1 console
1:265 "read"), <- 12:13
1:273 7}), <- 13:8
1:277 delete  <- 15:0
1:284 console.checkMixedEdges; <- 15:7 console
```
