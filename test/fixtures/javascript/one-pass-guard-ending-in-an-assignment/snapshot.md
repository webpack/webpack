## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] var[7,10] name[11,12] ;[12,13] var[14,17] name[18,23] =[24,25] num[26,27] ;[27,28] function[29,37] name[38,39] ([39,40] )[40,41] {[42,43] name[45,50] ++/--[50,52] ;[52,53] return[55,61] string[62,67|63,66]="set" ;[67,68] }[69,70] function[71,79] name[80,81] ([81,82] name[82,83] )[83,84] {[85,86] name[88,89] =[90,91] name[92,93] ;[93,94] if[96,98] ([99,100] name[100,101] )[101,102] return[103,109] ;[109,110] name[112,113] =[114,115] name[116,117] ([117,118] )[118,119] ;[119,120] }[121,122] function[123,131] name[132,133] ([133,134] name[134,135] )[135,136] {[137,138] name[140,141] =[142,143] name[144,145] ;[145,146] if[148,150] ([151,152] !/~[152,153] name[153,154] )[154,155] return[156,162] ;[162,163] name[165,166] =[167,168] name[169,170] ([170,171] )[171,172] ;[172,173] }[174,175] function[176,184] name[185,186] ([186,187] name[187,188] )[188,189] {[190,191] name[193,194] =[195,196] name[197,198] ;[198,199] if[201,203] ([204,205] name[205,206] )[206,207] return[208,214] ;[214,215] ([217,218] name[218,219] =[220,221] name[222,223] ([223,224] )[224,225] )[225,226] ,[226,227] name[228,233] ++/--[233,235] ;[235,236] }[237,238] name[239,240] ([240,241] num[241,242] )[242,243] ;[243,244] name[245,246] ([246,247] num[247,248] )[248,249] ;[249,250] name[251,252] ([252,253] num[253,254] )[254,255] ;[255,256] name[257,258] ([258,259] num[259,260] )[260,261] ;[261,262] name[263,270] .[270,271] name[271,274] ([274,275] name[275,276] ,[276,277] name[278,279] ,[279,280] name[281,286] )[286,287] ;[287,288] end=289
```

## parses: tree

```
Program[0,289] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="t"
  body[1]: VariableDeclaration[7,13] kind="var"
    declarations: VariableDeclarator[11,12]
      id: Identifier[11,12] name="c"
  body[2]: VariableDeclaration[14,28] kind="var"
    declarations: VariableDeclarator[18,27]
      id: Identifier[18,23] name="calls"
      init: Literal[26,27] value=0 raw="0"
  body[3]: FunctionDeclaration[29,70]
    id: Identifier[38,39] name="g"
    body: BlockStatement[42,70]
      body[0]: ExpressionStatement[45,53]
        expression: UpdateExpression[45,52] operator="++"
          argument: Identifier[45,50] name="calls"
      body[1]: ReturnStatement[55,68]
        argument: Literal[62,67] value="set" raw="\"set\""
  body[4]: FunctionDeclaration[71,122]
    id: Identifier[80,81] name="f"
    params: Identifier[82,83] name="v"
    body: BlockStatement[85,122]
      body[0]: ExpressionStatement[88,94]
        expression: AssignmentExpression[88,93] operator="="
          left: Identifier[88,89] name="c"
          right: Identifier[92,93] name="v"
      body[1]: IfStatement[96,110]
        test: Identifier[100,101] name="t"
        consequent: ReturnStatement[103,110]
      body[2]: ExpressionStatement[112,120]
        expression: AssignmentExpression[112,119] operator="="
          left: Identifier[112,113] name="t"
          right: CallExpression[116,119]
            callee: Identifier[116,117] name="g"
  body[5]: FunctionDeclaration[123,175]
    id: Identifier[132,133] name="h"
    params: Identifier[134,135] name="v"
    body: BlockStatement[137,175]
      body[0]: ExpressionStatement[140,146]
        expression: AssignmentExpression[140,145] operator="="
          left: Identifier[140,141] name="c"
          right: Identifier[144,145] name="v"
      body[1]: IfStatement[148,163]
        test: UnaryExpression[152,154] prefix operator="!"
          argument: Identifier[153,154] name="t"
        consequent: ReturnStatement[156,163]
      body[2]: ExpressionStatement[165,173]
        expression: AssignmentExpression[165,172] operator="="
          left: Identifier[165,166] name="t"
          right: CallExpression[169,172]
            callee: Identifier[169,170] name="g"
  body[6]: FunctionDeclaration[176,238]
    id: Identifier[185,186] name="k"
    params: Identifier[187,188] name="v"
    body: BlockStatement[190,238]
      body[0]: ExpressionStatement[193,199]
        expression: AssignmentExpression[193,198] operator="="
          left: Identifier[193,194] name="c"
          right: Identifier[197,198] name="v"
      body[1]: IfStatement[201,215]
        test: Identifier[205,206] name="t"
        consequent: ReturnStatement[208,215]
      body[2]: ExpressionStatement[217,236]
        expression: SequenceExpression[217,235]
          expressions[0]: AssignmentExpression[218,225] operator="="
            left: Identifier[218,219] name="t"
            right: CallExpression[222,225]
              callee: Identifier[222,223] name="g"
          expressions[1]: UpdateExpression[228,235] operator="++"
            argument: Identifier[228,233] name="calls"
  body[7]: ExpressionStatement[239,244]
    expression: CallExpression[239,243]
      callee: Identifier[239,240] name="k"
      arguments: Literal[241,242] value=0 raw="0"
  body[8]: ExpressionStatement[245,250]
    expression: CallExpression[245,249]
      callee: Identifier[245,246] name="f"
      arguments: Literal[247,248] value=1 raw="1"
  body[9]: ExpressionStatement[251,256]
    expression: CallExpression[251,255]
      callee: Identifier[251,252] name="f"
      arguments: Literal[253,254] value=2 raw="2"
  body[10]: ExpressionStatement[257,262]
    expression: CallExpression[257,261]
      callee: Identifier[257,258] name="h"
      arguments: Literal[259,260] value=3 raw="3"
  body[11]: ExpressionStatement[263,288]
    expression: CallExpression[263,287]
      callee: MemberExpression[263,274]
        object: Identifier[263,270] name="console"
        property: Identifier[271,274] name="log"
      arguments[0]: Identifier[275,276] name="t"
      arguments[1]: Identifier[278,279] name="c"
      arguments[2]: Identifier[281,286] name="calls"
```

## prints {"mode":"beautify"}: code

```
var t;
var c;
var calls = 0;
function g() {
  calls++;
  return "set";
}
function f(v) {
  c = v;
  if (t) return;
  t = g();
}
function h(v) {
  c = v;
  if (!t) return;
  t = g();
}
function k(v) {
  c = v;
  if (t) return;
  t = g(), calls++;
}
k(0);
f(1);
f(2);
h(3);
console.log(t, c, calls);
```

## prints {"mode":"minify"}: code

```
var t;var c;var calls=0;function g(){calls++;return"set"}function f(v){c=v;if(t)return;t=g()}function h(v){c=v;if(!t)return;t=g()}function k(v){c=v;if(t)return;t=g(),calls++}k(0);f(1);f(2);h(3);console.log(t,c,calls);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var t,c,calls=0;function g(){calls++;return"set"}function f(v){c=v;t||(t=g())}function h(v){c=v;if(t)t=g()}function k(v){c=v;if(!t)t=g(),calls++}k(0),f(1),f(2),h(3),console.log(t,c,calls);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var t,c,calls=0;function g(){calls++;return"set"}function f(n){c=n;t||(t=g())}function h(n){c=n;if(t)t=g()}function k(n){c=n;if(!t)t=g(),calls++}k(0),f(1),f(2),h(3),console.log(t,c,calls);
```

## prints {"mode":"copy"}: code

```
var t;
var c;
var calls = 0;
function g() {
	calls++;
	return "set";
}
function f(v) {
	c = v;
	if (t) return;
	t = g();
}
function h(v) {
	c = v;
	if (!t) return;
	t = g();
}
function k(v) {
	c = v;
	if (t) return;
	(t = g()), calls++;
}
k(0);
f(1);
f(2);
h(3);
console.log(t, c, calls);

```
