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
