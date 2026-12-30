## tokenizes: tokens

```
{[0,1] name[2,7] name[8,9] =[10,11] name[12,13] ([13,14] )[14,15] ;[15,16] }[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: BlockStatement[0,18]
    body: VariableDeclaration[2,16] kind="using"
      declarations: VariableDeclarator[8,15]
        id: Identifier[8,9] name="a"
        init: CallExpression[12,15]
          callee: Identifier[12,13] name="b"
```

## prints {"mode":"beautify"}: code

```
{
  using a = b();
}
```

## prints {"mode":"minify"}: code

```
{using a=b()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
{using a=b()}
```

## prints {"mode":"copy"}: code

```
{ using a = b(); }
```
