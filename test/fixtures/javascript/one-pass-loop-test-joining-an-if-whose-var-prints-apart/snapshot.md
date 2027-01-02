## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,23] ([23,24] name[24,25] )[25,26] {[27,28] for[30,33] ([34,35] ;[35,36] name[37,38] ;[38,39] )[40,41] if[44,46] ([47,48] ++/--[48,50] name[50,51] )[51,52] var[53,56] name[57,58] =[59,60] num[61,62] ,[62,63] name[64,65] =[66,67] ([68,69] ([69,70] name[70,71] =[72,73] num[74,75] )[75,76] ,[76,77] num[78,79] )[79,80] ;[80,81] else[84,88] break[89,94] ;[94,95] while[97,102] ([103,104] name[104,105] )[105,106] if[109,111] ([112,113] name[113,114] ([114,115] name[115,116] )[116,117] )[117,118] var[119,122] name[123,124] =[125,126] name[127,128] ([128,129] )[129,130] ,[130,131] name[132,133] =[134,135] ([136,137] ([137,138] name[138,139] =[140,141] num[142,143] )[143,144] ,[144,145] num[146,147] )[147,148] ;[148,149] else[152,156] break[157,162] ;[162,163] }[164,165] function[166,174] name[175,176] ([176,177] )[177,178] {[179,180] }[180,181] function[182,190] name[191,192] ([192,193] )[193,194] {[195,196] }[196,197] name[198,201] ([201,202] num[202,203] )[203,204] ;[204,205] name[206,213] .[213,214] name[214,217] ([217,218] name[218,219] )[219,220] ;[220,221] end=222
```

## parses: tree

```
Program[0,222] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="c"
      init: Literal[8,9] value=1 raw="1"
  body[1]: FunctionDeclaration[11,165]
    id: Identifier[20,23] name="run"
    params: Identifier[24,25] name="k"
    body: BlockStatement[27,165]
      body[0]: ForStatement[30,95]
        test: Identifier[37,38] name="k"
        body: IfStatement[44,95]
          test: UpdateExpression[48,51] prefix operator="++"
            argument: Identifier[50,51] name="a"
          consequent: VariableDeclaration[53,81] kind="var"
            declarations[0]: VariableDeclarator[57,62]
              id: Identifier[57,58] name="a"
              init: Literal[61,62] value=0 raw="0"
            declarations[1]: VariableDeclarator[64,80]
              id: Identifier[64,65] name="b"
              init: SequenceExpression[69,79]
                expressions[0]: AssignmentExpression[70,75] operator="="
                  left: Identifier[70,71] name="c"
                  right: Literal[74,75] value=0 raw="0"
                expressions[1]: Literal[78,79] value=0 raw="0"
          alternate: BreakStatement[89,95]
      body[1]: WhileStatement[97,163]
        test: Identifier[104,105] name="k"
        body: IfStatement[109,163]
          test: CallExpression[113,117]
            callee: Identifier[113,114] name="g"
            arguments: Identifier[115,116] name="a"
          consequent: VariableDeclaration[119,149] kind="var"
            declarations[0]: VariableDeclarator[123,130]
              id: Identifier[123,124] name="a"
              init: CallExpression[127,130]
                callee: Identifier[127,128] name="h"
            declarations[1]: VariableDeclarator[132,148]
              id: Identifier[132,133] name="d"
              init: SequenceExpression[137,147]
                expressions[0]: AssignmentExpression[138,143] operator="="
                  left: Identifier[138,139] name="c"
                  right: Literal[142,143] value=2 raw="2"
                expressions[1]: Literal[146,147] value=0 raw="0"
          alternate: BreakStatement[157,163]
  body[2]: FunctionDeclaration[166,181]
    id: Identifier[175,176] name="g"
    body: BlockStatement[179,181]
  body[3]: FunctionDeclaration[182,197]
    id: Identifier[191,192] name="h"
    body: BlockStatement[195,197]
  body[4]: ExpressionStatement[198,205]
    expression: CallExpression[198,204]
      callee: Identifier[198,201] name="run"
      arguments: Literal[202,203] value=0 raw="0"
  body[5]: ExpressionStatement[206,221]
    expression: CallExpression[206,220]
      callee: MemberExpression[206,217]
        object: Identifier[206,213] name="console"
        property: Identifier[214,217] name="log"
      arguments: Identifier[218,219] name="c"
```

## prints {"mode":"beautify"}: code

```
var c = 1;
function run(k) {
  for (;k;) if (++a) var a = 0, b = (c = 0, 0); else break;
  while (k) if (g(a)) var a = h(), d = (c = 2, 0); else break;
}
function g() {}
function h() {}
run(0);
console.log(c);
```

## prints {"mode":"minify"}: code

```
var c=1;function run(k){for(;k;)if(++a)var a=0,b=(c=0,0);else break;while(k)if(g(a))var a=h(),d=(c=2,0);else break}function g(){}function h(){}run(0);console.log(c);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var c=1;function run(k){for(;k&&++a;){var a=0;c=0}for(;k&&g(a);){var a=h();c=2}}function g(){}function h(){}run(0),console.log(c);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var c=1;function run(a){for(;a&&++n;){var n=0;c=0}for(;a&&g(n);){var n=h();c=2}}function g(){}function h(){}run(0),console.log(c);
```

## prints {"mode":"copy"}: code

```
var c = 1;
function run(k) {
	for (; k; )
		if (++a) var a = 0, b = ((c = 0), 0);
		else break;
	while (k)
		if (g(a)) var a = h(), d = ((c = 2), 0);
		else break;
}
function g() {}
function h() {}
run(0);
console.log(c);

```
