## tokenizes: tokens

```
string[0,12|1,11]="use client" ;[12,13] function[14,22] name[23,29] ([29,30] name[30,35] )[35,36] {[37,38] string[40,65|41,64]="@babel/helpers - typeof" ;[65,66] return[68,74] typeof[75,81] name[82,87] ;[87,88] }[89,90] name[91,98] .[98,99] name[99,102] ([102,103] name[103,109] ([109,110] num[110,111] )[111,112] )[112,113] ;[113,114] function[115,123] name[124,130] ([130,131] )[131,132] {[133,134] string[136,148|137,147]="use custom" ;[148,149] string[151,163|152,162]="use strict" ;[163,164] return[166,172] this[173,177] ;[177,178] }[179,180] name[181,188] .[188,189] name[189,192] ([192,193] name[193,199] ([199,200] )[200,201] )[201,202] ;[202,203] function[204,212] name[213,220] ([220,221] )[221,222] {[223,224] string[226,241|227,240]="use custom" ;[241,242] return[244,250] num[251,252] ;[252,253] }[254,255] name[256,263] .[263,264] name[264,267] ([267,268] name[268,275] ([275,276] )[276,277] )[277,278] ;[278,279] end=280
```

## parses: tree

```
Program[0,280] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use client"
    expression: Literal[0,12] value="use client" raw="\"use client\""
  body[1]: FunctionDeclaration[14,90]
    id: Identifier[23,29] name="typeOf"
    params: Identifier[30,35] name="value"
    body: BlockStatement[37,90]
      body[0]: ExpressionStatement[40,66] directive="@babel/helpers - typeof"
        expression: Literal[40,65] value="@babel/helpers - typeof" raw="\"@babel/helpers - typeof\""
      body[1]: ReturnStatement[68,88]
        argument: UnaryExpression[75,87] prefix operator="typeof"
          argument: Identifier[82,87] name="value"
  body[2]: ExpressionStatement[91,114]
    expression: CallExpression[91,113]
      callee: MemberExpression[91,102]
        object: Identifier[91,98] name="console"
        property: Identifier[99,102] name="log"
      arguments: CallExpression[103,112]
        callee: Identifier[103,109] name="typeOf"
        arguments: Literal[110,111] value=1 raw="1"
  body[3]: FunctionDeclaration[115,180]
    id: Identifier[124,130] name="strict"
    body: BlockStatement[133,180]
      body[0]: ExpressionStatement[136,149] directive="use custom"
        expression: Literal[136,148] value="use custom" raw="\"use custom\""
      body[1]: ExpressionStatement[151,164] directive="use strict"
        expression: Literal[151,163] value="use strict" raw="\"use strict\""
      body[2]: ReturnStatement[166,178]
        argument: ThisExpression[173,177]
  body[4]: ExpressionStatement[181,203]
    expression: CallExpression[181,202]
      callee: MemberExpression[181,192]
        object: Identifier[181,188] name="console"
        property: Identifier[189,192] name="log"
      arguments: CallExpression[193,201]
        callee: Identifier[193,199] name="strict"
  body[5]: FunctionDeclaration[204,255]
    id: Identifier[213,220] name="escaped"
    body: BlockStatement[223,255]
      body[0]: ExpressionStatement[226,242] directive="\\x75se custom"
        expression: Literal[226,241] value="use custom" raw="\"\\x75se custom\""
      body[1]: ReturnStatement[244,253]
        argument: Literal[251,252] value=2 raw="2"
  body[6]: ExpressionStatement[256,279]
    expression: CallExpression[256,278]
      callee: MemberExpression[256,267]
        object: Identifier[256,263] name="console"
        property: Identifier[264,267] name="log"
      arguments: CallExpression[268,277]
        callee: Identifier[268,275] name="escaped"
```

## prints {"mode":"beautify"}: code

```
"use client";
function typeOf(value) {
  "@babel/helpers - typeof";
  return typeof value;
}
console.log(typeOf(1));
function strict() {
  "use custom";
  "use strict";
  return this;
}
console.log(strict());
function escaped() {
  "\x75se custom";
  return 2;
}
console.log(escaped());
```

## prints {"mode":"minify"}: code

```
"use client";function typeOf(value){"@babel/helpers - typeof";return typeof value}console.log(typeOf(1));function strict(){"use custom";"use strict";return this}console.log(strict());function escaped(){"\x75se custom";return 2}console.log(escaped());
```

## prints {"mode":"copy"}: code

```
"use client";
function typeOf(value) {
	"@babel/helpers - typeof";
	return typeof value;
}
console.log(typeOf(1));
function strict() {
	"use custom";
	"use strict";
	return this;
}
console.log(strict());
function escaped() {
	"\x75se custom";
	return 2;
}
console.log(escaped());

```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function typeOf(value){return typeof value}console.log(typeOf(1));function strict(){"use strict";return this}console.log(strict());function escaped(){"\x75se custom";return 2}console.log(escaped());
```
