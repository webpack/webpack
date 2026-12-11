## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] name[14,15] ?[15,16] name[16,17] ([17,18] )[18,19] :[19,20] name[20,21] ([21,22] )[22,23] ;[23,24] return[24,30] name[31,32] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="c"
    body: BlockStatement[13,33]
      body[0]: ExpressionStatement[14,24]
        expression: ConditionalExpression[14,23]
          test: Identifier[14,15] name="c"
          consequent: CallExpression[16,19]
            callee: Identifier[16,17] name="a"
          alternate: CallExpression[20,23]
            callee: Identifier[20,21] name="b"
      body[1]: ReturnStatement[24,32]
        argument: Identifier[31,32] name="d"
```

## prints {"mode":"beautify"}: code

```
function f(c) {
  c ? a() : b();
  return d;
}
```

## prints {"mode":"minify"}: code

```
function f(c){c?a():b();return d}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(c){return c?a():b(),d}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"source":"a.js"}: code

```
function f(c){return c?a():b(),d}
```

## prints {"mode":"copy"}: code

```
function f(c){c?a():b();return d}
```
