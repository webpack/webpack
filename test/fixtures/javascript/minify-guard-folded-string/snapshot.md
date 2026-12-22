## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,18] )[18,19] {[20,21] if[23,25] ([26,27] name[27,32] </>/<=/>=[33,35] num[36,37] )[37,38] return[39,45] ;[45,46] string[48,56|49,55]="é" .[56,57] name[57,63] ([63,64] num[64,65] )[65,66] ;[66,67] }[68,69] name[70,73] ([73,74] num[74,75] )[75,76] ;[76,77] name[78,81] ([81,82] num[82,83] )[83,84] ;[84,85] name[86,93] .[93,94] name[94,97] ([97,98] string[98,104|99,103]="done" )[104,105] ;[105,106] var[108,111] name[112,117] =[118,119] num[120,121] ;[121,122] name[123,130] .[130,131] name[131,134] ([134,135] !/~[137,138] function[138,146] ([147,148] )[148,149] {[150,151] if[154,156] ([157,158] name[158,163] ++/--[163,165] </>/<=/>=[166,168] num[169,170] )[170,171] return[172,178] ;[178,179] string[182,185|183,184]="x" .[185,186] name[186,192] ([192,193] num[193,194] )[194,195] ;[195,196] }[198,199] ([199,200] )[200,201] ,[201,202] name[204,209] )[210,211] ;[211,212] end=213
```

## parses: tree

```
Program[0,213] sourceType="module"
  body[0]: FunctionDeclaration[0,69]
    id: Identifier[9,12] name="run"
    params: Identifier[13,18] name="count"
    body: BlockStatement[20,69]
      body[0]: IfStatement[23,46]
        test: BinaryExpression[27,37] operator="<="
          left: Identifier[27,32] name="count"
          right: Literal[36,37] value=0 raw="0"
        consequent: ReturnStatement[39,46]
      body[1]: ExpressionStatement[48,67]
        expression: CallExpression[48,66]
          callee: MemberExpression[48,63]
            object: Literal[48,56] value="é" raw="\"\\u00e9\""
            property: Identifier[57,63] name="charAt"
          arguments: Literal[64,65] value=0 raw="0"
  body[1]: ExpressionStatement[70,77]
    expression: CallExpression[70,76]
      callee: Identifier[70,73] name="run"
      arguments: Literal[74,75] value=1 raw="1"
  body[2]: ExpressionStatement[78,85]
    expression: CallExpression[78,84]
      callee: Identifier[78,81] name="run"
      arguments: Literal[82,83] value=0 raw="0"
  body[3]: ExpressionStatement[86,106]
    expression: CallExpression[86,105]
      callee: MemberExpression[86,97]
        object: Identifier[86,93] name="console"
        property: Identifier[94,97] name="log"
      arguments: Literal[98,104] value="done" raw="\"done\""
  body[4]: VariableDeclaration[108,122] kind="var"
    declarations: VariableDeclarator[112,121]
      id: Identifier[112,117] name="ticks"
      init: Literal[120,121] value=2 raw="2"
  body[5]: ExpressionStatement[123,212]
    expression: CallExpression[123,211]
      callee: MemberExpression[123,134]
        object: Identifier[123,130] name="console"
        property: Identifier[131,134] name="log"
      arguments[0]: UnaryExpression[137,201] prefix operator="!"
        argument: CallExpression[138,201]
          callee: FunctionExpression[138,199]
            body: BlockStatement[150,199]
              body[0]: IfStatement[154,179]
                test: BinaryExpression[158,170] operator="<="
                  left: UpdateExpression[158,165] operator="--"
                    argument: Identifier[158,163] name="ticks"
                  right: Literal[169,170] value=0 raw="0"
                consequent: ReturnStatement[172,179]
              body[1]: ExpressionStatement[182,196]
                expression: CallExpression[182,195]
                  callee: MemberExpression[182,192]
                    object: Literal[182,185] value="x" raw="\"x\""
                    property: Identifier[186,192] name="charAt"
                  arguments: Literal[193,194] value=0 raw="0"
      arguments[1]: Identifier[204,209] name="ticks"
```

## prints {"mode":"beautify"}: code

```
function run(count) {
  if (count <= 0) return;
  "é".charAt(0);
}
run(1);
run(0);
console.log("done");

var ticks = 2;
console.log(
  !function () {
    if (ticks-- <= 0) return;
    "x".charAt(0);
  }(),
  ticks
);
```

## prints {"mode":"minify"}: code

```
function run(count){if(count<=0)return;"é".charAt(0)}run(1);run(0);console.log("done");var ticks=2;console.log(!function(){if(ticks--<=0)return;"x".charAt(0)}(),ticks);
```

## prints {"mode":"minify","compress":{"side_effects":false,"directives":false},"mangle":false}: code

```
function run(count){count<=0||("é")}run(1),run(0),console.log("done");var ticks=2;console.log(!function(){ticks--<=0||("x")}(),ticks);
```

## prints {"mode":"minify","compress":{"side_effects":false,"directives":false,"passes":2},"mangle":true}: code

```
function run(n){n<=0||("é")}run(1),run(0),console.log("done");var ticks=2;console.log(!function(){ticks--<=0||("x")}(),ticks);
```

## prints {"mode":"minify","compress":{"side_effects":false,"directives":false},"mangle":true,"format":{"ascii_only":true,"semicolons":false}}: code

```
function run(n){n<=0||("\xe9")}run(1),run(0),console.log("done")
var ticks=2
console.log(!function(){ticks--<=0||("x")}(),ticks)

```

## prints {"mode":"copy"}: code

```
function run(count) {
	if (count <= 0) return;
	"\u00e9".charAt(0);
}
run(1);
run(0);
console.log("done");

var ticks = 2;
console.log(
	!function () {
		if (ticks-- <= 0) return;
		"x".charAt(0);
	}(),
	ticks
);

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
function n(n){n<0}n(1),n(0),console.log("done");var c=2;console.log(!function(){c--<0}(),c);
```
