## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] {[13,14] string[14,26|15,25]="use strict" ;[26,27] name[27,28] ([28,29] )[29,30] }[30,31] name[31,32] ([32,33] )[33,34] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: FunctionDeclaration[0,35]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,35]
      body[0]: BlockStatement[13,31]
        body[0]: ExpressionStatement[14,27]
          expression: Literal[14,26] value="use strict" raw="\"use strict\""
        body[1]: ExpressionStatement[27,30]
          expression: CallExpression[27,30]
            callee: Identifier[27,28] name="g"
      body[1]: ExpressionStatement[31,34]
        expression: CallExpression[31,34]
          callee: Identifier[31,32] name="h"
```

## prints {"mode":"beautify"}: code

```
function f() {
  {
    "use strict";
    g();
  }
  h();
}
```

## prints {"mode":"minify"}: code

```
function f(){{"use strict";g()}h()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){g(),h()}
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":{"toplevel":false}}: code

```
function f(){{"use strict";g()}h()}
```

## prints {"mode":"copy"}: code

```
function f(){{"use strict";g()}h()}
```
