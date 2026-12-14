## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] =[16,17] num[18,19] )[19,20] {[21,22] name[24,31] .[31,32] name[32,35] ([35,36] name[36,37] )[37,38] ;[38,39] }[40,41] function[42,50] name[51,52] ([52,53] name[53,54] =[55,56] num[57,58] ,[58,59] name[60,61] ,[61,62] name[63,64] =[65,66] string[67,70|68,69]="x" )[70,71] {[72,73] name[75,82] .[82,83] name[83,86] ([86,87] name[87,88] )[88,89] ;[89,90] }[91,92] function[93,101] name[102,103] ([103,104] name[104,105] ,[105,106] name[107,108] =[109,110] num[111,112] )[112,113] {[114,115] name[117,124] .[124,125] name[125,128] ([128,129] name[129,130] ,[130,131] name[132,141] .[141,142] name[142,148] )[148,149] ;[149,150] }[151,152] function[153,161] name[162,163] ([163,164] name[164,165] ,[165,166] name[167,168] =[169,170] num[171,172] )[172,173] {[174,175] var[177,180] name[181,182] ;[182,183] name[185,192] .[192,193] name[193,196] ([196,197] name[197,198] ,[198,199] name[200,201] )[201,202] ;[202,203] }[204,205] var[206,209] name[210,211] =[212,213] {[214,215] name[217,220] name[221,222] ([222,223] name[223,224] =[225,226] num[227,228] )[228,229] {[230,231] }[231,232] ,[232,233] name[235,236] ([236,237] name[237,238] ,[238,239] name[240,241] =[242,243] num[244,245] )[245,246] {[247,248] return[251,257] name[258,259] ;[259,260] }[262,263] }[264,265] ;[265,266] name[267,268] ([268,269] num[269,270] )[270,271] ;[271,272] name[273,274] ([274,275] )[275,276] ;[276,277] name[278,279] ([279,280] num[280,281] ,[281,282] num[283,284] )[284,285] ;[285,286] name[287,288] ([288,289] num[289,290] )[290,291] ;[291,292] name[293,300] .[300,301] name[301,304] ([304,305] name[305,306] .[306,307] name[307,313] ,[313,314] name[315,316] .[316,317] name[317,323] ,[323,324] name[325,326] .[326,327] name[327,333] ,[333,334] name[335,336] .[336,337] name[337,343] ,[343,344] name[345,346] .[346,347] name[347,348] .[348,349] name[349,355] ,[355,356] name[357,358] .[358,359] name[359,360] ([360,361] num[361,362] )[362,363] )[363,364] ;[364,365] end=366
```

## parses: tree

```
Program[0,366] sourceType="module"
  body[0]: FunctionDeclaration[0,41]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: AssignmentPattern[14,19]
      left: Identifier[14,15] name="b"
      right: Literal[18,19] value=3 raw="3"
    body: BlockStatement[21,41]
      body: ExpressionStatement[24,39]
        expression: CallExpression[24,38]
          callee: MemberExpression[24,35]
            object: Identifier[24,31] name="console"
            property: Identifier[32,35] name="log"
          arguments: Identifier[36,37] name="a"
  body[1]: FunctionDeclaration[42,92]
    id: Identifier[51,52] name="g"
    params[0]: AssignmentPattern[53,58]
      left: Identifier[53,54] name="a"
      right: Literal[57,58] value=1 raw="1"
    params[1]: Identifier[60,61] name="b"
    params[2]: AssignmentPattern[63,70]
      left: Identifier[63,64] name="c"
      right: Literal[67,70] value="x" raw="\"x\""
    body: BlockStatement[72,92]
      body: ExpressionStatement[75,90]
        expression: CallExpression[75,89]
          callee: MemberExpression[75,86]
            object: Identifier[75,82] name="console"
            property: Identifier[83,86] name="log"
          arguments: Identifier[87,88] name="a"
  body[2]: FunctionDeclaration[93,152]
    id: Identifier[102,103] name="h"
    params[0]: Identifier[104,105] name="a"
    params[1]: AssignmentPattern[107,112]
      left: Identifier[107,108] name="b"
      right: Literal[111,112] value=1 raw="1"
    body: BlockStatement[114,152]
      body: ExpressionStatement[117,150]
        expression: CallExpression[117,149]
          callee: MemberExpression[117,128]
            object: Identifier[117,124] name="console"
            property: Identifier[125,128] name="log"
          arguments[0]: Identifier[129,130] name="a"
          arguments[1]: MemberExpression[132,148]
            object: Identifier[132,141] name="arguments"
            property: Identifier[142,148] name="length"
  body[3]: FunctionDeclaration[153,205]
    id: Identifier[162,163] name="k"
    params[0]: Identifier[164,165] name="a"
    params[1]: AssignmentPattern[167,172]
      left: Identifier[167,168] name="b"
      right: Literal[171,172] value=1 raw="1"
    body: BlockStatement[174,205]
      body[0]: VariableDeclaration[177,183] kind="var"
        declarations: VariableDeclarator[181,182]
          id: Identifier[181,182] name="b"
      body[1]: ExpressionStatement[185,203]
        expression: CallExpression[185,202]
          callee: MemberExpression[185,196]
            object: Identifier[185,192] name="console"
            property: Identifier[193,196] name="log"
          arguments[0]: Identifier[197,198] name="a"
          arguments[1]: Identifier[200,201] name="b"
  body[4]: VariableDeclaration[206,266] kind="var"
    declarations: VariableDeclarator[210,265]
      id: Identifier[210,211] name="o"
      init: ObjectExpression[214,265]
        properties[0]: Property[217,232] kind="set"
          key: Identifier[221,222] name="x"
          value: FunctionExpression[222,232]
            params: AssignmentPattern[223,228]
              left: Identifier[223,224] name="v"
              right: Literal[227,228] value=1 raw="1"
            body: BlockStatement[230,232]
        properties[1]: Property[235,263] method kind="init"
          key: Identifier[235,236] name="m"
          value: FunctionExpression[236,263]
            params[0]: Identifier[237,238] name="a"
            params[1]: AssignmentPattern[240,245]
              left: Identifier[240,241] name="b"
              right: Literal[244,245] value=2 raw="2"
            body: BlockStatement[247,263]
              body: ReturnStatement[251,260]
                argument: Identifier[258,259] name="a"
  body[5]: ExpressionStatement[267,272]
    expression: CallExpression[267,271]
      callee: Identifier[267,268] name="f"
      arguments: Literal[269,270] value=1 raw="1"
  body[6]: ExpressionStatement[273,277]
    expression: CallExpression[273,276]
      callee: Identifier[273,274] name="g"
  body[7]: ExpressionStatement[278,286]
    expression: CallExpression[278,285]
      callee: Identifier[278,279] name="h"
      arguments[0]: Literal[280,281] value=1 raw="1"
      arguments[1]: Literal[283,284] value=2 raw="2"
  body[8]: ExpressionStatement[287,292]
    expression: CallExpression[287,291]
      callee: Identifier[287,288] name="k"
      arguments: Literal[289,290] value=1 raw="1"
  body[9]: ExpressionStatement[293,365]
    expression: CallExpression[293,364]
      callee: MemberExpression[293,304]
        object: Identifier[293,300] name="console"
        property: Identifier[301,304] name="log"
      arguments[0]: MemberExpression[305,313]
        object: Identifier[305,306] name="f"
        property: Identifier[307,313] name="length"
      arguments[1]: MemberExpression[315,323]
        object: Identifier[315,316] name="g"
        property: Identifier[317,323] name="length"
      arguments[2]: MemberExpression[325,333]
        object: Identifier[325,326] name="h"
        property: Identifier[327,333] name="length"
      arguments[3]: MemberExpression[335,343]
        object: Identifier[335,336] name="k"
        property: Identifier[337,343] name="length"
      arguments[4]: MemberExpression[345,355]
        object: MemberExpression[345,348]
          object: Identifier[345,346] name="o"
          property: Identifier[347,348] name="m"
        property: Identifier[349,355] name="length"
      arguments[5]: CallExpression[357,363]
        callee: MemberExpression[357,360]
          object: Identifier[357,358] name="o"
          property: Identifier[359,360] name="m"
        arguments: Literal[361,362] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
function f(a, b = 3) {
  console.log(a);
}
function g(a = 1, b, c = "x") {
  console.log(a);
}
function h(a, b = 1) {
  console.log(a, arguments.length);
}
function k(a, b = 1) {
  var b;
  console.log(a, b);
}
var o =
  {
    set x(v = 1) {},
    m(a, b = 2) {
      return a;
    }
  };
f(1);
g();
h(1, 2);
k(1);
console.log(f.length, g.length, h.length, k.length, o.m.length, o.m(5));
```

## prints {"mode":"minify"}: code

```
function f(a,b=3){console.log(a)}function g(a=1,b,c="x"){console.log(a)}function h(a,b=1){console.log(a,arguments.length)}function k(a,b=1){var b;console.log(a,b)}var o={set x(v=1){},m(a,b=2){return a}};f(1);g();h(1,2);k(1);console.log(f.length,g.length,h.length,k.length,o.m.length,o.m(5));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function f(a){console.log(a)}function g(a=1){console.log(a)}function h(a,b=1){console.log(a,arguments.length)}function k(a,b=1){console.log(a,b)}var o={set x(v=1){},m(a){return a}};f(1),g(),h(1,2),k(1),console.log(1,0,1,1,o.m.length,o.m(5));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(a){console.log(a)}function g(a=1){console.log(a)}function h(a,b=1){console.log(a,arguments.length)}function k(a,b=1){console.log(a,b)}var o={set x(v=1){},m(a){return a}};f(1),g(),h(1,2),k(1),console.log(1,0,1,1,o.m.length,o.m(5));
```

## prints {"mode":"minify","compress":{"keep_fargs":false},"mangle":false}: code

```
function f(a){console.log(a)}function g(a=1){console.log(a)}function h(a,b=1){console.log(a,arguments.length)}function k(a,b=1){console.log(a,b)}var o={set x(v=1){},m(a){return a}};f(1),g(),h(1,2),k(1),console.log(1,0,1,1,o.m.length,o.m(5));
```

## prints {"mode":"copy"}: code

```
function f(a, b = 3) {
	console.log(a);
}
function g(a = 1, b, c = "x") {
	console.log(a);
}
function h(a, b = 1) {
	console.log(a, arguments.length);
}
function k(a, b = 1) {
	var b;
	console.log(a, b);
}
var o = {
	set x(v = 1) {},
	m(a, b = 2) {
		return a;
	}
};
f(1);
g();
h(1, 2);
k(1);
console.log(f.length, g.length, h.length, k.length, o.m.length, o.m(5));

```
