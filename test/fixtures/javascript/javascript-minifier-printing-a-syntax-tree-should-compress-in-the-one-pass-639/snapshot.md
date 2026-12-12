## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] function[13,21] name[22,23] ([23,24] )[24,25] {[25,26] }[26,27] name[27,28] ([28,29] )[29,30] ;[30,31] name[31,32] ([32,33] num[33,34] ,[34,35] name[35,36] ([36,37] )[37,38] ,[38,39] ...[39,42] name[42,43] )[43,44] ;[44,45] name[45,46] ([46,47] )[47,48] }[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: FunctionDeclaration[0,49]
    id: Identifier[9,10] name="m"
    body: BlockStatement[12,49]
      body[0]: FunctionDeclaration[13,27]
        id: Identifier[22,23] name="g"
        body: BlockStatement[25,27]
      body[1]: ExpressionStatement[27,31]
        expression: CallExpression[27,30]
          callee: Identifier[27,28] name="f"
      body[2]: ExpressionStatement[31,45]
        expression: CallExpression[31,44]
          callee: Identifier[31,32] name="g"
          arguments[0]: Literal[33,34] value=1 raw="1"
          arguments[1]: CallExpression[35,38]
            callee: Identifier[35,36] name="h"
          arguments[2]: SpreadElement[39,43]
            argument: Identifier[42,43] name="a"
      body[3]: ExpressionStatement[45,48]
        expression: CallExpression[45,48]
          callee: Identifier[45,46] name="k"
```

## prints {"mode":"beautify"}: code

```
function m() {
  function g() {}
  f();
  g(1, h(), ...a);
  k();
}
```

## prints {"mode":"minify"}: code

```
function m(){function g(){}f();g(1,h(),...a);k()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function m(){f(),[h(),...a],k()}
```

## prints {"mode":"copy"}: code

```
function m(){function g(){}f();g(1,h(),...a);k()}
```
