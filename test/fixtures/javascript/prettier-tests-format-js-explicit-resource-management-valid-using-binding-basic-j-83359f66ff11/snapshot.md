## tokenizes: tokens

```
{[0,1] name[4,9] name[10,15] =[16,17] name[18,27] ([27,28] )[28,29] ;[29,30] }[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: BlockStatement[0,32]
    body: VariableDeclaration[4,30] kind="using"
      declarations: VariableDeclarator[10,29]
        id: Identifier[10,15] name="basic"
        init: CallExpression[18,29]
          callee: Identifier[18,27] name="getReader"
```

## prints {"mode":"beautify"}: code

```
{
  using basic = getReader();
}
```

## prints {"mode":"minify"}: code

```
{using basic=getReader()}
```

## prints {"mode":"copy"}: code

```
{
  using basic = getReader();
}

```
