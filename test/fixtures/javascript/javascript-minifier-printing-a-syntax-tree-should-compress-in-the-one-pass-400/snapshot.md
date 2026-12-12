## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] {[13,14] function[14,22] name[23,24] ([24,25] )[25,26] {[26,27] }[27,28] name[28,29] ([29,30] name[30,31] )[31,32] }[32,33] }[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: FunctionDeclaration[0,34]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,34]
      body: BlockStatement[13,33]
        body[0]: FunctionDeclaration[14,28]
          id: Identifier[23,24] name="y"
          body: BlockStatement[26,28]
        body[1]: ExpressionStatement[28,32]
          expression: CallExpression[28,32]
            callee: Identifier[28,29] name="h"
            arguments: Identifier[30,31] name="y"
```

## prints {"mode":"beautify"}: code

```
function f() {
  {
    function y() {}
    h(y);
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){{function y(){}h(y)}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){{function n(){}h(n)}}
```

## prints {"mode":"copy"}: code

```
function f(){{function y(){}h(y)}}
```
