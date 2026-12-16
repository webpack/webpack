## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] function[6,14] ([14,15] name[15,16] )[16,17] {[17,18] string[18,30|19,29]="use strict" ;[30,31] return[31,37] name[38,39] }[39,40] ;[40,41] var[41,44] name[45,46] =[46,47] function[47,55] comment[56,68|58,66|56,58]/* ([68,69] name[69,70] )[70,71] {[71,72] return[72,78] name[79,80] }[80,81] ;[81,82] name[82,89] .[89,90] name[90,94] =[95,96] [[97,98] name[98,99] ,[99,100] name[101,102] ][102,103] ;[103,104] name[105,112] .[112,113] name[113,116] ([116,117] name[117,118] ([118,119] num[119,120] )[120,121] ,[121,122] name[122,123] ([123,124] num[124,125] )[125,126] ,[126,127] name[127,128] .[128,129] name[129,138] ==/!=/===/!==[138,140] null[140,144] ,[144,145] name[145,146] .[146,147] name[147,156] ==/!=/===/!==[156,158] null[158,162] )[162,163] end=164
```

## parses: tree

```
Program[0,164] sourceType="module"
  body[0]: VariableDeclaration[0,41] kind="var"
    declarations: VariableDeclarator[4,40]
      id: Identifier[4,5] name="f"
      init: FunctionExpression[6,40]
        params: Identifier[15,16] name="x"
        body: BlockStatement[17,40]
          body[0]: ExpressionStatement[18,31] directive="use strict"
            expression: Literal[18,30] value="use strict" raw="\"use strict\""
          body[1]: ReturnStatement[31,39]
            argument: Identifier[38,39] name="x"
  body[1]: VariableDeclaration[41,82] kind="var"
    declarations: VariableDeclarator[45,81]
      id: Identifier[45,46] name="h"
      init: FunctionExpression[47,81]
        params: Identifier[69,70] name="x"
        body: BlockStatement[71,81]
          body: ReturnStatement[72,80]
            argument: Identifier[79,80] name="x"
  body[2]: ExpressionStatement[82,104]
    expression: AssignmentExpression[82,103] operator="="
      left: MemberExpression[82,94]
        object: Identifier[82,89] name="console"
        property: Identifier[90,94] name="keep"
      right: ArrayExpression[97,103]
        elements[0]: Identifier[98,99] name="f"
        elements[1]: Identifier[101,102] name="h"
  body[3]: ExpressionStatement[105,163]
    expression: CallExpression[105,163]
      callee: MemberExpression[105,116]
        object: Identifier[105,112] name="console"
        property: Identifier[113,116] name="log"
      arguments[0]: CallExpression[117,121]
        callee: Identifier[117,118] name="f"
        arguments: Literal[119,120] value=2 raw="2"
      arguments[1]: CallExpression[122,126]
        callee: Identifier[122,123] name="h"
        arguments: Literal[124,125] value=3 raw="3"
      arguments[2]: BinaryExpression[127,144] operator="!="
        left: MemberExpression[127,138]
          object: Identifier[127,128] name="f"
          property: Identifier[129,138] name="prototype"
        right: Literal[140,144] raw="null"
      arguments[3]: BinaryExpression[145,162] operator="!="
        left: MemberExpression[145,156]
          object: Identifier[145,146] name="h"
          property: Identifier[147,156] name="prototype"
        right: Literal[158,162] raw="null"
```

## prints {"mode":"beautify"}: code

```
var f =
  function(x) {
    "use strict";
    return x;
  };
var h =
  function(x) {
    return x;
  };
console.keep = [f, h];
console.log(f(2), h(3), f.prototype != null, h.prototype != null);
```

## prints {"mode":"minify"}: code

```
var f=function(x){"use strict";return x};var h=function(x){return x};console.keep=[f,h];console.log(f(2),h(3),f.prototype!=null,h.prototype!=null);
```

## prints {"mode":"minify","module":false,"ecma":2020,"mangle":false,"compress":{"defaults":false,"unsafe_arrows":true},"format":{"comments":"all"}}: code

```
var f=function(x){"use strict";return x},h=function(x){return x};console.keep=[f,h];console.log(f(2),h(3),f.prototype!=null,h.prototype!=null);
```

## prints {"mode":"copy"}: code

```
var f=function(x){"use strict";return x};var h=function /* header */(x){return x};console.keep = [f, h];
console.log(f(2),h(3),f.prototype!=null,h.prototype!=null)

```
