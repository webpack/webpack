## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,25] ([25,26] )[26,27] {[28,29] name[31,36] ++/--[36,38] ;[38,39] return[41,47] num[48,49] ;[49,50] }[51,52] function[53,61] name[62,65] ([65,66] name[66,67] )[67,68] {[69,70] switch[72,78] ([79,80] name[80,81] )[81,82] {[83,84] case[87,91] num[92,93] :[93,94] {[95,96] for[100,103] ([104,105] var[105,108] name[109,110] =[111,112] num[113,114] ;[114,115] name[116,117] ([117,118] )[118,119] &&[120,122] num[123,124] ;[124,125] )[126,127] ;[127,128] }[131,132] }[134,135] return[137,143] [[144,145] name[145,146] ,[146,147] name[148,153] ][153,154] ;[154,155] }[156,157] name[158,165] .[165,166] name[166,169] ([169,170] name[170,173] ([173,174] num[174,175] )[175,176] ,[176,177] name[178,181] ([181,182] num[182,183] )[183,184] )[184,185] ;[185,186] end=187
```

## parses: tree

```
Program[0,187] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="calls"
      init: Literal[12,13] value=0 raw="0"
  body[1]: FunctionDeclaration[15,52]
    id: Identifier[24,25] name="f"
    body: BlockStatement[28,52]
      body[0]: ExpressionStatement[31,39]
        expression: UpdateExpression[31,38] operator="++"
          argument: Identifier[31,36] name="calls"
      body[1]: ReturnStatement[41,50]
        argument: Literal[48,49] value=1 raw="1"
  body[2]: FunctionDeclaration[53,157]
    id: Identifier[62,65] name="run"
    params: Identifier[66,67] name="x"
    body: BlockStatement[69,157]
      body[0]: SwitchStatement[72,135]
        discriminant: Identifier[80,81] name="x"
        cases: SwitchCase[87,132]
          test: Literal[92,93] value=1 raw="1"
          consequent: BlockStatement[95,132]
            body: ForStatement[100,128]
              init: VariableDeclaration[105,114] kind="var"
                declarations: VariableDeclarator[109,114]
                  id: Identifier[109,110] name="b"
                  init: Literal[113,114] value=5 raw="5"
              test: LogicalExpression[116,124] operator="&&"
                left: CallExpression[116,119]
                  callee: Identifier[116,117] name="f"
                right: Literal[123,124] value=0 raw="0"
              body: EmptyStatement[127,128]
      body[1]: ReturnStatement[137,155]
        argument: ArrayExpression[144,154]
          elements[0]: Identifier[145,146] name="b"
          elements[1]: Identifier[148,153] name="calls"
  body[3]: ExpressionStatement[158,186]
    expression: CallExpression[158,185]
      callee: MemberExpression[158,169]
        object: Identifier[158,165] name="console"
        property: Identifier[166,169] name="log"
      arguments[0]: CallExpression[170,176]
        callee: Identifier[170,173] name="run"
        arguments: Literal[174,175] value=1 raw="1"
      arguments[1]: CallExpression[178,184]
        callee: Identifier[178,181] name="run"
        arguments: Literal[182,183] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
var calls = 0;
function f() {
  calls++;
  return 1;
}
function run(x) {
  switch (x) {
    case 1:
    {
      for (var b = 5; f() && 0;) ;
    }
  }
  return [b, calls];
}
console.log(run(1), run(2));
```

## prints {"mode":"minify"}: code

```
var calls=0;function f(){calls++;return 1}function run(x){switch(x){case 1:{for(var b=5;f()&&0;);}}return[b,calls]}console.log(run(1),run(2));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var calls=0;function f(){return calls++,1}function run(x){if(x===1)for(var b=5;f()&&0;);return[b,calls]}console.log(run(1),run(2));
```

## prints {"mode":"copy"}: code

```
var calls = 0;
function f() {
	calls++;
	return 1;
}
function run(x) {
	switch (x) {
		case 1: {
			for (var b = 5; f() && 0; );
		}
	}
	return [b, calls];
}
console.log(run(1), run(2));

```
