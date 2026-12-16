## tokenizes: tokens

```
name[0,7] ([7,8] string[8,11|9,10]="a" )[11,12] .[12,13] name[13,14] .[14,15] name[15,16] ([16,17] )[17,18] ;[18,19] name[20,26] .[26,27] name[27,34] .[34,35] name[35,36] =[37,38] num[39,40] ;[40,41] name[42,49] .[49,50] name[50,51] =[52,53] name[54,61] ;[61,62] name[63,69] ([69,70] [[70,71] string[71,74|72,73]="a" ][74,75] ,[75,76] ([77,78] name[78,79] )[79,80] =>[81,83] name[84,85] )[85,86] ;[86,87] end=87
```

## parses: tree

```
Program[0,87] sourceType="module"
  body[0]: ExpressionStatement[0,19]
    expression: CallExpression[0,18]
      callee: MemberExpression[0,16]
        object: MemberExpression[0,14]
          object: CallExpression[0,12]
            callee: Identifier[0,7] name="require"
            arguments: Literal[8,11] value="a" raw="'a'"
          property: Identifier[13,14] name="b"
        property: Identifier[15,16] name="c"
  body[1]: ExpressionStatement[20,41]
    expression: AssignmentExpression[20,40] operator="="
      left: MemberExpression[20,36]
        object: MemberExpression[20,34]
          object: Identifier[20,26] name="module"
          property: Identifier[27,34] name="exports"
        property: Identifier[35,36] name="x"
      right: Literal[39,40] value=1 raw="1"
  body[2]: ExpressionStatement[42,62]
    expression: AssignmentExpression[42,61] operator="="
      left: MemberExpression[42,51]
        object: Identifier[42,49] name="exports"
        property: Identifier[50,51] name="y"
      right: Identifier[54,61] name="require"
  body[3]: ExpressionStatement[63,87]
    expression: CallExpression[63,86]
      callee: Identifier[63,69] name="define"
      arguments[0]: ArrayExpression[70,75]
        elements: Literal[71,74] value="a" raw="'a'"
      arguments[1]: ArrowFunctionExpression[77,85] expression
        params: Identifier[78,79] name="a"
        body: Identifier[84,85] name="a"
```

## prints {"mode":"beautify"}: code

```
require("a").b.c();
module.exports.x = 1;
exports.y = require;
define(["a"], (a) => a);
```

## prints {"mode":"minify"}: code

```
require("a").b.c();module.exports.x=1;exports.y=require;define(["a"],a=>a);
```

## prints {"mode":"copy"}: code

```
require('a').b.c(); module.exports.x = 1; exports.y = require; define(['a'], (a) => a);
```
