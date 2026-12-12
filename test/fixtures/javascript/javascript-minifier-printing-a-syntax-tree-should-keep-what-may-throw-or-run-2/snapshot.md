## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[18,19] name[20,25] name[26,31] name[32,33] =[34,35] name[36,37] ([37,38] )[38,39] ;[39,40] }[41,42] name[43,44] ([44,45] )[45,46] ;[46,47] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body[0]: FunctionDeclaration[0,42] async
    id: Identifier[15,16] name="g"
    body: BlockStatement[18,42]
      body: VariableDeclaration[20,40] kind="await using"
        declarations: VariableDeclarator[32,39]
          id: Identifier[32,33] name="x"
          init: CallExpression[36,39]
            callee: Identifier[36,37] name="f"
  body[1]: ExpressionStatement[43,47]
    expression: CallExpression[43,46]
      callee: Identifier[43,44] name="g"
```

## prints {"mode":"beautify"}: code

```
async function g() {
  await using x = f();
}
g();
```

## prints {"mode":"minify"}: code

```
async function g(){await using x=f()}g();
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
async function g(){await using n=f()}g();
```

## prints {"mode":"copy"}: code

```
async function g(){ await using x = f(); } g();
```
