## tokenizes: tokens

```
name[0,1] ([1,2] )[2,3] ;[3,4] function[5,13] name[14,15] ([15,16] )[16,17] {[18,19] return[20,26] name[27,28] ([28,29] )[29,30] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body[0]: ExpressionStatement[0,4]
    expression: CallExpression[0,3]
      callee: Identifier[0,1] name="u"
  body[1]: FunctionDeclaration[5,32]
    id: Identifier[14,15] name="u"
    body: BlockStatement[18,32]
      body: ReturnStatement[20,30]
        argument: CallExpression[27,30]
          callee: Identifier[27,28] name="g"
```

## prints {"mode":"beautify"}: code

```
u();
function u() {
  return g();
}
```

## prints {"mode":"minify"}: code

```
u();function u(){return g()}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
g();
```

## prints {"mode":"copy"}: code

```
u(); function u() { return g() }
```
