## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] function[8,16] ([17,18] name[18,19] )[19,20] {[21,22] name[24,31] .[31,32] name[32,35] ([35,36] string[36,39|37,38]="f" ,[39,40] name[41,42] )[42,43] ;[43,44] }[45,46] ;[46,47] function[48,56] name[57,60] ([60,61] name[61,62] ,[62,63] name[64,65] )[65,66] {[67,68] switch[70,76] ([77,78] name[78,79] )[79,80] {[81,82] case[85,89] num[90,91] :[91,92] if[96,98] ([99,100] name[100,101] )[101,102] return[103,109] name[110,111] ([111,112] num[112,113] )[113,114] ;[114,115] else[119,123] name[124,125] ([125,126] num[126,127] )[127,128] ;[128,129] }[131,132] name[134,135] ([135,136] num[136,137] )[137,138] ;[138,139] }[140,141] name[142,145] ([145,146] num[146,147] ,[147,148] num[149,150] )[150,151] ;[151,152] name[153,156] ([156,157] num[157,158] ,[158,159] num[160,161] )[161,162] ;[162,163] name[164,167] ([167,168] num[168,169] ,[169,170] num[171,172] )[172,173] ;[173,174] name[175,178] ([178,179] num[179,180] ,[180,181] num[182,183] )[183,184] ;[184,185] end=186
```

## parses: tree

```
Program[0,186] sourceType="module"
  body[0]: VariableDeclaration[0,47] kind="var"
    declarations: VariableDeclarator[4,46]
      id: Identifier[4,5] name="f"
      init: FunctionExpression[8,46]
        params: Identifier[18,19] name="v"
        body: BlockStatement[21,46]
          body: ExpressionStatement[24,44]
            expression: CallExpression[24,43]
              callee: MemberExpression[24,35]
                object: Identifier[24,31] name="console"
                property: Identifier[32,35] name="log"
              arguments[0]: Literal[36,39] value="f" raw="\"f\""
              arguments[1]: Identifier[41,42] name="v"
  body[1]: FunctionDeclaration[48,141]
    id: Identifier[57,60] name="run"
    params[0]: Identifier[61,62] name="x"
    params[1]: Identifier[64,65] name="a"
    body: BlockStatement[67,141]
      body[0]: SwitchStatement[70,132]
        discriminant: Identifier[78,79] name="x"
        cases: SwitchCase[85,129]
          test: Literal[90,91] value=1 raw="1"
          consequent: IfStatement[96,129]
            test: Identifier[100,101] name="a"
            consequent: ReturnStatement[103,115]
              argument: CallExpression[110,114]
                callee: Identifier[110,111] name="f"
                arguments: Literal[112,113] value=1 raw="1"
            alternate: ExpressionStatement[124,129]
              expression: CallExpression[124,128]
                callee: Identifier[124,125] name="f"
                arguments: Literal[126,127] value=2 raw="2"
      body[1]: ExpressionStatement[134,139]
        expression: CallExpression[134,138]
          callee: Identifier[134,135] name="f"
          arguments: Literal[136,137] value=3 raw="3"
  body[2]: ExpressionStatement[142,152]
    expression: CallExpression[142,151]
      callee: Identifier[142,145] name="run"
      arguments[0]: Literal[146,147] value=1 raw="1"
      arguments[1]: Literal[149,150] value=0 raw="0"
  body[3]: ExpressionStatement[153,163]
    expression: CallExpression[153,162]
      callee: Identifier[153,156] name="run"
      arguments[0]: Literal[157,158] value=1 raw="1"
      arguments[1]: Literal[160,161] value=1 raw="1"
  body[4]: ExpressionStatement[164,174]
    expression: CallExpression[164,173]
      callee: Identifier[164,167] name="run"
      arguments[0]: Literal[168,169] value=2 raw="2"
      arguments[1]: Literal[171,172] value=0 raw="0"
  body[5]: ExpressionStatement[175,185]
    expression: CallExpression[175,184]
      callee: Identifier[175,178] name="run"
      arguments[0]: Literal[179,180] value=2 raw="2"
      arguments[1]: Literal[182,183] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var f =
  function(v) {
    console.log("f", v);
  };
function run(x, a) {
  switch (x) {
    case 1:
    if (a) return f(1); else f(2);
  }
  f(3);
}
run(1, 0);
run(1, 1);
run(2, 0);
run(2, 1);
```

## prints {"mode":"minify"}: code

```
var f=function(v){console.log("f",v)};function run(x,a){switch(x){case 1:if(a)return f(1);else f(2)}f(3)}run(1,0);run(1,1);run(2,0);run(2,1);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var f=function(n){console.log("f",n)};function run(n,r){if(n===1){if(r)return f(1);f(2)}f(3)}run(1,0),run(1,1),run(2,0),run(2,1);
```

## prints {"mode":"copy"}: code

```
var f = function (v) {
	console.log("f", v);
};
function run(x, a) {
	switch (x) {
		case 1:
			if (a) return f(1);
			else f(2);
	}
	f(3);
}
run(1, 0);
run(1, 1);
run(2, 0);
run(2, 1);

```
