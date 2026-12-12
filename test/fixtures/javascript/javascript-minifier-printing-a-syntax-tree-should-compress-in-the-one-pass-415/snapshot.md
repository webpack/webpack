## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] {[13,14] string[14,20|15,19]="use " +/-[20,21] string[21,29|22,28]="strict" ;[29,30] name[30,31] ([31,32] )[32,33] }[33,34] name[34,35] ([35,36] )[36,37] }[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: FunctionDeclaration[0,38]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,38]
      body[0]: BlockStatement[13,34]
        body[0]: ExpressionStatement[14,30]
          expression: BinaryExpression[14,29] operator="+"
            left: Literal[14,20] value="use " raw="\"use \""
            right: Literal[21,29] value="strict" raw="\"strict\""
        body[1]: ExpressionStatement[30,33]
          expression: CallExpression[30,33]
            callee: Identifier[30,31] name="g"
      body[1]: ExpressionStatement[34,37]
        expression: CallExpression[34,37]
          callee: Identifier[34,35] name="h"
```

## prints {"mode":"beautify"}: code

```
function f() {
  {
    "use " + "strict";
    g();
  }
  h();
}
```

## prints {"mode":"minify"}: code

```
function f(){{"use "+"strict";g()}h()}
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":{"toplevel":false}}: code

```
function f(){;"use strict";g(),h()}
```

## prints {"mode":"copy"}: code

```
function f(){{"use "+"strict";g()}h()}
```
