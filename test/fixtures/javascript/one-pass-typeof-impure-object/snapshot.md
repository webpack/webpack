## tokenizes: tokens

```
comment[0,78|2,78|0,2]// function[79,87] name[88,89] ([89,90] )[90,91] {[92,93] name[95,102] .[102,103] name[103,106] ([106,107] string[107,110|108,109]="x" )[110,111] ;[111,112] return[114,120] num[121,122] ;[122,123] }[124,125] function[126,134] name[135,136] ([136,137] )[137,138] {[139,140] var[142,145] name[146,147] =[148,149] [[150,151] name[151,152] ([152,153] )[153,154] ][154,155] ;[155,156] return[158,164] typeof[165,171] name[172,173] ;[173,174] }[175,176] name[177,184] .[184,185] name[185,188] ([188,189] name[189,190] ([190,191] )[191,192] )[192,193] ;[193,194] function[195,203] name[204,205] ([205,206] )[206,207] {[208,209] var[211,214] name[215,216] =[217,218] {[219,220] name[221,222] :[222,223] name[224,225] ([225,226] )[226,227] }[228,229] ;[229,230] return[232,238] typeof[239,245] name[246,247] ;[247,248] }[249,250] name[251,258] .[258,259] name[259,262] ([262,263] name[263,264] ([264,265] )[265,266] )[266,267] ;[267,268] function[269,277] name[278,279] ([279,280] )[280,281] {[282,283] var[285,288] name[289,290] =[291,292] [[293,294] num[294,295] ][295,296] ;[296,297] return[299,305] typeof[306,312] name[313,314] ;[314,315] }[316,317] name[318,325] .[325,326] name[326,329] ([329,330] name[330,331] ([331,332] )[332,333] )[333,334] ;[334,335] end=336
```

## parses: tree

```
Program[0,336] sourceType="module"
  body[0]: FunctionDeclaration[79,125]
    id: Identifier[88,89] name="x"
    body: BlockStatement[92,125]
      body[0]: ExpressionStatement[95,112]
        expression: CallExpression[95,111]
          callee: MemberExpression[95,106]
            object: Identifier[95,102] name="console"
            property: Identifier[103,106] name="log"
          arguments: Literal[107,110] value="x" raw="\"x\""
      body[1]: ReturnStatement[114,123]
        argument: Literal[121,122] value=1 raw="1"
  body[1]: FunctionDeclaration[126,176]
    id: Identifier[135,136] name="f"
    body: BlockStatement[139,176]
      body[0]: VariableDeclaration[142,156] kind="var"
        declarations: VariableDeclarator[146,155]
          id: Identifier[146,147] name="a"
          init: ArrayExpression[150,155]
            elements: CallExpression[151,154]
              callee: Identifier[151,152] name="x"
      body[1]: ReturnStatement[158,174]
        argument: UnaryExpression[165,173] prefix operator="typeof"
          argument: Identifier[172,173] name="a"
  body[2]: ExpressionStatement[177,194]
    expression: CallExpression[177,193]
      callee: MemberExpression[177,188]
        object: Identifier[177,184] name="console"
        property: Identifier[185,188] name="log"
      arguments: CallExpression[189,192]
        callee: Identifier[189,190] name="f"
  body[3]: FunctionDeclaration[195,250]
    id: Identifier[204,205] name="g"
    body: BlockStatement[208,250]
      body[0]: VariableDeclaration[211,230] kind="var"
        declarations: VariableDeclarator[215,229]
          id: Identifier[215,216] name="b"
          init: ObjectExpression[219,229]
            properties: Property[221,227] kind="init"
              key: Identifier[221,222] name="k"
              value: CallExpression[224,227]
                callee: Identifier[224,225] name="x"
      body[1]: ReturnStatement[232,248]
        argument: UnaryExpression[239,247] prefix operator="typeof"
          argument: Identifier[246,247] name="b"
  body[4]: ExpressionStatement[251,268]
    expression: CallExpression[251,267]
      callee: MemberExpression[251,262]
        object: Identifier[251,258] name="console"
        property: Identifier[259,262] name="log"
      arguments: CallExpression[263,266]
        callee: Identifier[263,264] name="g"
  body[5]: FunctionDeclaration[269,317]
    id: Identifier[278,279] name="h"
    body: BlockStatement[282,317]
      body[0]: VariableDeclaration[285,297] kind="var"
        declarations: VariableDeclarator[289,296]
          id: Identifier[289,290] name="c"
          init: ArrayExpression[293,296]
            elements: Literal[294,295] value=1 raw="1"
      body[1]: ReturnStatement[299,315]
        argument: UnaryExpression[306,314] prefix operator="typeof"
          argument: Identifier[313,314] name="c"
  body[6]: ExpressionStatement[318,335]
    expression: CallExpression[318,334]
      callee: MemberExpression[318,329]
        object: Identifier[318,325] name="console"
        property: Identifier[326,329] name="log"
      arguments: CallExpression[330,333]
        callee: Identifier[330,331] name="h"
```

## prints {"mode":"beautify"}: code

```
function x() {
  console.log("x");
  return 1;
}
function f() {
  var a = [x()];
  return typeof a;
}
console.log(f());
function g() {
  var b = { k: x() };
  return typeof b;
}
console.log(g());
function h() {
  var c = [1];
  return typeof c;
}
console.log(h());
```

## prints {"mode":"minify"}: code

```
function x(){console.log("x");return 1}function f(){var a=[x()];return typeof a}console.log(f());function g(){var b={k:x()};return typeof b}console.log(g());function h(){var c=[1];return typeof c}console.log(h());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function x(){return console.log("x"),1}console.log(typeof[x()]),console.log(typeof{k:x()}),console.log("object");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function x(){return console.log("x"),1}function f(){return typeof[x()]}console.log(f());function g(){return typeof{k:x()}}console.log(g());function h(){return"object"}console.log(h());
```

## prints {"mode":"copy"}: code

```
// A `typeof` of a name set to an object made by running code keeps that code.
function x() {
	console.log("x");
	return 1;
}
function f() {
	var a = [x()];
	return typeof a;
}
console.log(f());
function g() {
	var b = { k: x() };
	return typeof b;
}
console.log(g());
function h() {
	var c = [1];
	return typeof c;
}
console.log(h());

```
