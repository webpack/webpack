## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] string[13,19|14,18]="use " +/-[19,20] string[20,28|21,27]="strict" ;[28,29] name[29,30] ([30,31] )[31,32] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,33]
      body[0]: ExpressionStatement[13,29]
        expression: BinaryExpression[13,28] operator="+"
          left: Literal[13,19] value="use " raw="\"use \""
          right: Literal[20,28] value="strict" raw="\"strict\""
      body[1]: ExpressionStatement[29,32]
        expression: CallExpression[29,32]
          callee: Identifier[29,30] name="g"
```

## prints {"mode":"beautify"}: code

```
function f() {
  "use " + "strict";
  g();
}
```

## prints {"mode":"minify"}: code

```
function f(){"use "+"strict";g()}
```

## prints {"mode":"minify","compress":{"toplevel":false,"side_effects":false},"mangle":{"toplevel":false}}: code

```
function f(){;"use strict";g()}
```

## prints {"mode":"copy"}: code

```
function f(){"use "+"strict";g()}
```
