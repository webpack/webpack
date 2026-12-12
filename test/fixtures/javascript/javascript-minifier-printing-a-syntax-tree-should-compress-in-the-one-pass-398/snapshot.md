## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] ([14,15] )[15,16] ;[16,17] {[17,18] name[18,19] ([19,20] )[20,21] ;[21,22] name[22,23] ([23,24] )[24,25] }[25,26] name[26,27] ([27,28] )[28,29] }[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: FunctionDeclaration[0,30]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,30]
      body[0]: ExpressionStatement[13,17]
        expression: CallExpression[13,16]
          callee: Identifier[13,14] name="g"
      body[1]: BlockStatement[17,26]
        body[0]: ExpressionStatement[18,22]
          expression: CallExpression[18,21]
            callee: Identifier[18,19] name="h"
        body[1]: ExpressionStatement[22,25]
          expression: CallExpression[22,25]
            callee: Identifier[22,23] name="k"
      body[2]: ExpressionStatement[26,29]
        expression: CallExpression[26,29]
          callee: Identifier[26,27] name="m"
```

## prints {"mode":"beautify"}: code

```
function f() {
  g();
  {
    h();
    k();
  }
  m();
}
```

## prints {"mode":"minify"}: code

```
function f(){g();{h();k()}m()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){g(),h(),k(),m()}
```

## prints {"mode":"copy"}: code

```
function f(){g();{h();k()}m()}
```
