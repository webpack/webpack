## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] {[13,14] {[14,15] string[15,27|16,26]="use strict" }[27,28] name[28,29] ([29,30] )[30,31] }[31,32] name[32,33] ([33,34] )[34,35] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: FunctionDeclaration[0,36]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,36]
      body[0]: BlockStatement[13,32]
        body[0]: BlockStatement[14,28]
          body: ExpressionStatement[15,27]
            expression: Literal[15,27] value="use strict" raw="\"use strict\""
        body[1]: ExpressionStatement[28,31]
          expression: CallExpression[28,31]
            callee: Identifier[28,29] name="g"
      body[1]: ExpressionStatement[32,35]
        expression: CallExpression[32,35]
          callee: Identifier[32,33] name="h"
```

## prints {"mode":"beautify"}: code

```
function f() {
  {
    {
      "use strict";
    }
    g();
  }
  h();
}
```

## prints {"mode":"minify"}: code

```
function f(){{{"use strict"}g()}h()}
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":{"toplevel":false}}: code

```
function f(){{"use strict"}g(),h()}
```

## prints {"mode":"copy"}: code

```
function f(){{{"use strict"}g()}h()}
```
