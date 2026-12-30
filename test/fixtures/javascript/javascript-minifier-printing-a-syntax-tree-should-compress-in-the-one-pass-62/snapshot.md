## tokenizes: tokens

```
{[0,1] const[2,7] name[8,9] =[10,11] name[12,13] ([13,14] )[14,15] ;[15,16] name[17,22] name[23,24] =[25,26] name[27,28] ;[28,29] name[30,31] ([31,32] name[32,33] )[33,34] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: BlockStatement[0,36]
    body[0]: VariableDeclaration[2,16] kind="const"
      declarations: VariableDeclarator[8,15]
        id: Identifier[8,9] name="a"
        init: CallExpression[12,15]
          callee: Identifier[12,13] name="g"
    body[1]: VariableDeclaration[17,29] kind="using"
      declarations: VariableDeclarator[23,28]
        id: Identifier[23,24] name="b"
        init: Identifier[27,28] name="a"
    body[2]: ExpressionStatement[30,34]
      expression: CallExpression[30,34]
        callee: Identifier[30,31] name="h"
        arguments: Identifier[32,33] name="b"
```

## prints {"mode":"beautify"}: code

```
{
  const a = g();
  using b = a;
  h(b);
}
```

## prints {"mode":"minify"}: code

```
{const a=g();using b=a;h(b)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
{let a=g();using b=a;h(b)}
```

## prints {"mode":"copy"}: code

```
{ const a = g(); using b = a; h(b) }
```
