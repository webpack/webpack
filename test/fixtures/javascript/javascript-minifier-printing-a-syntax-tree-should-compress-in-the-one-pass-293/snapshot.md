## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] ([14,15] )[15,16] ;[16,17] function[17,25] name[26,27] ([27,28] )[28,29] {[29,30] name[30,31] ([31,32] )[32,33] }[33,34] function[34,42] name[43,44] ([44,45] )[45,46] {[46,47] name[47,48] ([48,49] )[49,50] }[50,51] }[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: FunctionDeclaration[0,52]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,52]
      body[0]: ExpressionStatement[13,17]
        expression: CallExpression[13,16]
          callee: Identifier[13,14] name="d"
      body[1]: FunctionDeclaration[17,34]
        id: Identifier[26,27] name="c"
        body: BlockStatement[29,34]
          body: ExpressionStatement[30,33]
            expression: CallExpression[30,33]
              callee: Identifier[30,31] name="x"
      body[2]: FunctionDeclaration[34,51]
        id: Identifier[43,44] name="d"
        body: BlockStatement[46,51]
          body: ExpressionStatement[47,50]
            expression: CallExpression[47,50]
              callee: Identifier[47,48] name="c"
```

## prints {"mode":"beautify"}: code

```
function f() {
  d();
  function c() {
    x();
  }
  function d() {
    c();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){d();function c(){x()}function d(){c()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){x()}
```

## prints {"mode":"copy"}: code

```
function f(){d();function c(){x()}function d(){c()}}
```
