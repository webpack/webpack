## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] var[14,17] name[18,22] =[23,24] num[25,26] ;[26,27] var[28,31] name[32,36] =[37,38] name[39,43] ;[43,44] ([45,46] function[46,54] ([55,56] name[56,61] )[61,62] {[63,64] name[66,71] =[72,73] name[74,78] ;[78,79] name[81,85] =[86,87] num[88,89] ;[89,90] return[92,98] name[99,104] ;[104,105] }[106,107] )[107,108] ([108,109] num[109,110] )[110,111] ;[111,112] name[113,120] .[120,121] name[121,124] ([124,125] name[125,129] ,[129,130] name[131,135] )[135,136] ;[136,137] end=138
```

## parses: tree

```
Program[0,138] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: VariableDeclaration[14,27] kind="var"
    declarations: VariableDeclarator[18,26]
      id: Identifier[18,22] name="kept"
      init: Literal[25,26] value=1 raw="1"
  body[2]: VariableDeclaration[28,44] kind="var"
    declarations: VariableDeclarator[32,43]
      id: Identifier[32,36] name="held"
      init: Identifier[39,43] name="kept"
  body[3]: ExpressionStatement[45,112]
    expression: CallExpression[45,111]
      callee: FunctionExpression[46,107]
        params: Identifier[56,61] name="value"
        body: BlockStatement[63,107]
          body[0]: ExpressionStatement[66,79]
            expression: AssignmentExpression[66,78] operator="="
              left: Identifier[66,71] name="value"
              right: Identifier[74,78] name="kept"
          body[1]: ExpressionStatement[81,90]
            expression: AssignmentExpression[81,89] operator="="
              left: Identifier[81,85] name="kept"
              right: Literal[88,89] value=5 raw="5"
          body[2]: ReturnStatement[92,105]
            argument: Identifier[99,104] name="value"
      arguments: Literal[109,110] value=2 raw="2"
  body[4]: ExpressionStatement[113,137]
    expression: CallExpression[113,136]
      callee: MemberExpression[113,124]
        object: Identifier[113,120] name="console"
        property: Identifier[121,124] name="log"
      arguments[0]: Identifier[125,129] name="held"
      arguments[1]: Identifier[131,135] name="kept"
```

## prints {"mode":"beautify"}: code

```
"use strict";
var kept = 1;
var held = kept;
(
  function (value) {
    value = kept;
    kept = 5;
    return value;
  }
)(2);
console.log(held, kept);
```

## prints {"mode":"minify"}: code

```
"use strict";var kept=1;var held=kept;(function(value){value=kept;kept=5;return value})(2);console.log(held,kept);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
"use strict";var kept=1,held=kept;!function(e){e=kept,kept=5}(2),console.log(held,kept);
```

## prints {"mode":"minify","compress":{"module":true,"passes":2},"mangle":false,"module":true,"sourceType":"module"}: code

```
var kept=1,held=kept;!function(value){value=kept,kept=5}(2),console.log(held,kept);
```

## prints {"mode":"copy"}: code

```
"use strict";
var kept = 1;
var held = kept;
(function (value) {
	value = kept;
	kept = 5;
	return value;
})(2);
console.log(held, kept);

```
