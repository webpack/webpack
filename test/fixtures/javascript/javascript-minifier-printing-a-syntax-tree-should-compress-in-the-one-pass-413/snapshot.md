## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] ;[13,14] {[14,15] string[15,27|16,26]="use strict" ;[27,28] name[28,29] ([29,30] )[30,31] }[31,32] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,33]
      body[0]: EmptyStatement[13,14]
      body[1]: BlockStatement[14,32]
        body[0]: ExpressionStatement[15,28]
          expression: Literal[15,27] value="use strict" raw="\"use strict\""
        body[1]: ExpressionStatement[28,31]
          expression: CallExpression[28,31]
            callee: Identifier[28,29] name="g"
```

## prints {"mode":"beautify"}: code

```
function f() {
  {
    "use strict";
    g();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){{"use strict";g()}}
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":{"toplevel":false}}: code

```
function f(){{"use strict";g()}}
```

## prints {"mode":"copy"}: code

```
function f(){;{"use strict";g()}}
```
