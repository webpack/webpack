## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] {[13,14] ([14,15] string[15,27|16,26]="use strict" )[27,28] }[28,29] name[29,30] ([30,31] )[31,32] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,33]
      body[0]: BlockStatement[13,29]
        body: ExpressionStatement[14,28]
          expression: Literal[15,27] value="use strict" raw="\"use strict\""
      body[1]: ExpressionStatement[29,32]
        expression: CallExpression[29,32]
          callee: Identifier[29,30] name="h"
```

## prints {"mode":"beautify"}: code

```
function f() {
  {
    "use strict";
  }
  h();
}
```

## prints {"mode":"minify"}: code

```
function f(){{"use strict"}h()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){h()}
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":{"toplevel":false}}: code

```
function f(){;"use strict";h()}
```

## prints {"mode":"copy"}: code

```
function f(){{("use strict")}h()}
```
