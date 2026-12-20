## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,16] )[16,17] {[18,19] string[21,33|22,32]="use strict" ;[33,34] var[36,39] name[40,45] ;[45,46] name[48,55] .[55,56] name[56,59] ([59,60] ([60,61] name[61,66] =[67,68] string[69,78|70,77]="updated" )[78,79] ,[79,80] name[81,90] [[90,91] num[91,92] ][92,93] )[93,94] ;[94,95] }[96,97] )[97,98] ([98,99] string[99,109|100,108]="original" )[109,110] ;[110,111] ([113,114] function[114,122] ([123,124] name[124,129] )[129,130] {[131,132] var[134,137] name[138,143] ;[143,144] name[146,153] .[153,154] name[154,157] ([157,158] ([158,159] name[159,164] =[165,166] string[167,176|168,175]="updated" )[176,177] ,[177,178] name[179,188] [[188,189] num[189,190] ][190,191] )[191,192] ;[192,193] }[194,195] )[195,196] ([196,197] string[197,207|198,206]="original" )[207,208] ;[208,209] end=210
```

## parses: tree

```
Program[0,210] sourceType="module"
  body[0]: ExpressionStatement[0,111]
    expression: CallExpression[0,110]
      callee: FunctionExpression[1,97]
        params: Identifier[11,16] name="value"
        body: BlockStatement[18,97]
          body[0]: ExpressionStatement[21,34] directive="use strict"
            expression: Literal[21,33] value="use strict" raw="\"use strict\""
          body[1]: VariableDeclaration[36,46] kind="var"
            declarations: VariableDeclarator[40,45]
              id: Identifier[40,45] name="value"
          body[2]: ExpressionStatement[48,95]
            expression: CallExpression[48,94]
              callee: MemberExpression[48,59]
                object: Identifier[48,55] name="console"
                property: Identifier[56,59] name="log"
              arguments[0]: AssignmentExpression[61,78] operator="="
                left: Identifier[61,66] name="value"
                right: Literal[69,78] value="updated" raw="\"updated\""
              arguments[1]: MemberExpression[81,93] computed
                object: Identifier[81,90] name="arguments"
                property: Literal[91,92] value=0 raw="0"
      arguments: Literal[99,109] value="original" raw="\"original\""
  body[1]: ExpressionStatement[113,209]
    expression: CallExpression[113,208]
      callee: FunctionExpression[114,195]
        params: Identifier[124,129] name="value"
        body: BlockStatement[131,195]
          body[0]: VariableDeclaration[134,144] kind="var"
            declarations: VariableDeclarator[138,143]
              id: Identifier[138,143] name="value"
          body[1]: ExpressionStatement[146,193]
            expression: CallExpression[146,192]
              callee: MemberExpression[146,157]
                object: Identifier[146,153] name="console"
                property: Identifier[154,157] name="log"
              arguments[0]: AssignmentExpression[159,176] operator="="
                left: Identifier[159,164] name="value"
                right: Literal[167,176] value="updated" raw="\"updated\""
              arguments[1]: MemberExpression[179,191] computed
                object: Identifier[179,188] name="arguments"
                property: Literal[189,190] value=0 raw="0"
      arguments: Literal[197,207] value="original" raw="\"original\""
```

## prints {"mode":"beautify"}: code

```
(
  function (value) {
    "use strict";
    var value;
    console.log(value = "updated", arguments[0]);
  }
)("original");

(
  function (value) {
    var value;
    console.log(value = "updated", arguments[0]);
  }
)("original");
```

## prints {"mode":"minify"}: code

```
(function(value){"use strict";var value;console.log(value="updated",arguments[0])})("original");(function(value){var value;console.log(value="updated",arguments[0])})("original");
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false}: code

```
!function(){"use strict";console.log("updated",arguments[0])}("original"),function(value){console.log(value="updated",arguments[0])}("original");
```

## prints {"mode":"copy"}: code

```
(function (value) {
	"use strict";
	var value;
	console.log((value = "updated"), arguments[0]);
})("original");

(function (value) {
	var value;
	console.log((value = "updated"), arguments[0]);
})("original");

```
