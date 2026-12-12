## tokenizes: tokens

```
{[0,1] name[2,7] name[8,9] =[10,11] name[12,13] ([13,14] )[14,15] ;[15,16] name[17,22] name[23,24] =[25,26] name[27,28] ([28,29] )[29,30] ;[30,31] name[32,33] ([33,34] name[34,35] ,[35,36] name[37,38] )[38,39] }[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: BlockStatement[0,41]
    body[0]: VariableDeclaration[2,16] kind="using"
      declarations: VariableDeclarator[8,15]
        id: Identifier[8,9] name="a"
        init: CallExpression[12,15]
          callee: Identifier[12,13] name="b"
    body[1]: VariableDeclaration[17,31] kind="using"
      declarations: VariableDeclarator[23,30]
        id: Identifier[23,24] name="c"
        init: CallExpression[27,30]
          callee: Identifier[27,28] name="d"
    body[2]: ExpressionStatement[32,39]
      expression: CallExpression[32,39]
        callee: Identifier[32,33] name="f"
        arguments[0]: Identifier[34,35] name="a"
        arguments[1]: Identifier[37,38] name="c"
```

## prints {"mode":"beautify"}: code

```
{
  using a = b();
  using c = d();
  f(a, c);
}
```

## prints {"mode":"minify"}: code

```
{using a=b();using c=d();f(a,c)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
{using a=b(),c=d();f(a,c)}
```

## prints {"mode":"copy"}: code

```
{ using a = b(); using c = d(); f(a, c) }
```
