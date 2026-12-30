## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[14,19] name[20,21] =[22,23] name[24,25] ([25,26] )[26,27] ;[27,28] }[29,30] name[31,32] ([32,33] )[33,34] ;[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body[0]: FunctionDeclaration[0,30]
    id: Identifier[9,10] name="g"
    body: BlockStatement[12,30]
      body: VariableDeclaration[14,28] kind="using"
        declarations: VariableDeclarator[20,27]
          id: Identifier[20,21] name="x"
          init: CallExpression[24,27]
            callee: Identifier[24,25] name="f"
  body[1]: ExpressionStatement[31,35]
    expression: CallExpression[31,34]
      callee: Identifier[31,32] name="g"
```

## prints {"mode":"beautify"}: code

```
function g() {
  using x = f();
}
g();
```

## prints {"mode":"minify"}: code

```
function g(){using x=f()}g();
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
function g(){using g=f()}g();
```

## prints {"mode":"copy"}: code

```
function g(){ using x = f(); } g();
```
