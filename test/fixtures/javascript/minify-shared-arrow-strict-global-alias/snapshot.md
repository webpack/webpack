## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] var[13,16] name[17,21] =[21,22] false[22,27] ,[27,28] name[28,40] ;[40,41] var[41,44] name[45,46] =[46,47] name[47,48] =>[48,50] {[50,51] name[51,52] ([52,53] )[53,54] ;[54,55] return[55,61] name[62,63] }[63,64] ;[64,65] function[65,73] name[74,75] ([75,76] )[76,77] {[77,78] if[78,80] ([80,81] !/~[81,82] name[82,86] )[86,87] {[87,88] name[88,92] =[92,93] true[93,97] ;[97,98] name[98,110] =[110,111] name[111,121] .[121,122] name[122,123] ([123,124] num[124,125] )[125,126] }[126,127] }[127,128] name[128,135] .[135,136] name[136,139] ([139,140] name[140,141] ([141,142] num[142,143] )[143,144] ,[144,145] name[145,146] ([146,147] num[147,148] )[148,149] ,[149,150] name[150,162] )[162,163] ;[163,164] end=165
```

## parses: tree

```
Program[0,165] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: VariableDeclaration[13,41] kind="var"
    declarations[0]: VariableDeclarator[17,27]
      id: Identifier[17,21] name="seen"
      init: Literal[22,27] value=false raw="false"
    declarations[1]: VariableDeclarator[28,40]
      id: Identifier[28,40] name="reentryValue"
  body[2]: VariableDeclaration[41,65] kind="var"
    declarations: VariableDeclarator[45,64]
      id: Identifier[45,46] name="f"
      init: ArrowFunctionExpression[47,64]
        params: Identifier[47,48] name="x"
        body: BlockStatement[50,64]
          body[0]: ExpressionStatement[51,55]
            expression: CallExpression[51,54]
              callee: Identifier[51,52] name="g"
          body[1]: ReturnStatement[55,63]
            argument: Identifier[62,63] name="x"
  body[3]: FunctionDeclaration[65,128]
    id: Identifier[74,75] name="g"
    body: BlockStatement[77,128]
      body: IfStatement[78,127]
        test: UnaryExpression[81,86] prefix operator="!"
          argument: Identifier[82,86] name="seen"
        consequent: BlockStatement[87,127]
          body[0]: ExpressionStatement[88,98]
            expression: AssignmentExpression[88,97] operator="="
              left: Identifier[88,92] name="seen"
              right: Literal[93,97] value=true raw="true"
          body[1]: ExpressionStatement[98,126]
            expression: AssignmentExpression[98,126] operator="="
              left: Identifier[98,110] name="reentryValue"
              right: CallExpression[111,126]
                callee: MemberExpression[111,123]
                  object: Identifier[111,121] name="globalThis"
                  property: Identifier[122,123] name="f"
                arguments: Literal[124,125] value=9 raw="9"
  body[4]: ExpressionStatement[128,164]
    expression: CallExpression[128,163]
      callee: MemberExpression[128,139]
        object: Identifier[128,135] name="console"
        property: Identifier[136,139] name="log"
      arguments[0]: CallExpression[140,144]
        callee: Identifier[140,141] name="f"
        arguments: Literal[142,143] value=2 raw="2"
      arguments[1]: CallExpression[145,149]
        callee: Identifier[145,146] name="f"
        arguments: Literal[147,148] value=2 raw="2"
      arguments[2]: Identifier[150,162] name="reentryValue"
```

## prints {"mode":"beautify"}: code

```
"use strict";
var seen = false, reentryValue;
var f =
  x => {
    g();
    return x;
  };
function g() {
  if (!seen) {
    seen = true;
    reentryValue = globalThis.f(9);
  }
}
console.log(f(2), f(2), reentryValue);
```

## prints {"mode":"minify"}: code

```
"use strict";var seen=false,reentryValue;var f=x=>{g();return x};function g(){if(!seen){seen=true;reentryValue=globalThis.f(9)}}console.log(f(2),f(2),reentryValue);
```

## prints {"compress":{"toplevel":true},"mangle":false,"module":false,"sourceType":"script","ecma":2020,"mode":"minify"}: code

```
"use strict";var seen=!1,reentryValue,f=x=>{seen||(seen=!0,reentryValue=globalThis.f(9));return x};console.log(f(2),f(2),reentryValue);
```

## prints {"mode":"copy"}: code

```
"use strict";var seen=false,reentryValue;var f=x=>{g();return x};function g(){if(!seen){seen=true;reentryValue=globalThis.f(9)}}console.log(f(2),f(2),reentryValue);

```
