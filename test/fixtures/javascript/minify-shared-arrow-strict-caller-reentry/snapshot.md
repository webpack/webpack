## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] ([13,14] function[14,22] ([22,23] )[23,24] {[24,25] const[25,30] name[31,32] =[32,33] name[33,34] =>[34,36] {[36,37] name[37,38] ([38,39] )[39,40] ;[40,41] return[41,47] name[48,49] }[49,50] ;[50,51] name[51,58] .[58,59] name[59,62] ([62,63] name[63,64] ([64,65] num[65,66] )[66,67] ,[67,68] name[68,69] ([69,70] num[70,71] )[71,72] ,[72,73] name[73,85] )[85,86] }[86,87] )[87,88] ([88,89] )[89,90] ;[90,91] end=92
```

## parses: tree

```
Program[0,92] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[13,91]
    expression: CallExpression[13,90]
      callee: FunctionExpression[14,87]
        body: BlockStatement[24,87]
          body[0]: VariableDeclaration[25,51] kind="const"
            declarations: VariableDeclarator[31,50]
              id: Identifier[31,32] name="f"
              init: ArrowFunctionExpression[33,50]
                params: Identifier[33,34] name="x"
                body: BlockStatement[36,50]
                  body[0]: ExpressionStatement[37,41]
                    expression: CallExpression[37,40]
                      callee: Identifier[37,38] name="g"
                  body[1]: ReturnStatement[41,49]
                    argument: Identifier[48,49] name="x"
          body[1]: ExpressionStatement[51,86]
            expression: CallExpression[51,86]
              callee: MemberExpression[51,62]
                object: Identifier[51,58] name="console"
                property: Identifier[59,62] name="log"
              arguments[0]: CallExpression[63,67]
                callee: Identifier[63,64] name="f"
                arguments: Literal[65,66] value=2 raw="2"
              arguments[1]: CallExpression[68,72]
                callee: Identifier[68,69] name="f"
                arguments: Literal[70,71] value=2 raw="2"
              arguments[2]: Identifier[73,85] name="reentryValue"
```

## prints {"mode":"beautify"}: code

```
"use strict";
(
  function() {
    const f =
      x => {
        g();
        return x;
      };
    console.log(f(2), f(2), reentryValue);
  }
)();
```

## prints {"mode":"minify"}: code

```
"use strict";(function(){const f=x=>{g();return x};console.log(f(2),f(2),reentryValue)})();
```

## prints {"compress":{"toplevel":true},"mangle":false,"module":false,"sourceType":"script","ecma":2020,"mode":"minify"}: code

```
"use strict";{let f=x=>(g(),2);console.log(f(2),f(2),reentryValue)}
```

## prints {"mode":"copy"}: code

```
"use strict";(function(){const f=x=>{g();return x};console.log(f(2),f(2),reentryValue)})();

```
