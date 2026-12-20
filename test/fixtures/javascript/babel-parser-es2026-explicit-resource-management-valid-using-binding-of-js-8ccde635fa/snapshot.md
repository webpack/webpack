## tokenizes: tokens

```
{[0,1] name[4,9] name[10,12] =[13,14] name[15,21] ([21,22] )[22,23] ;[23,24] }[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: BlockStatement[0,26]
    body: VariableDeclaration[4,24] kind="using"
      declarations: VariableDeclarator[10,23]
        id: Identifier[10,12] name="of"
        init: CallExpression[15,23]
          callee: Identifier[15,21] name="reader"
```

## prints {"mode":"beautify"}: code

```
{
  using of = reader();
}
```

## prints {"mode":"minify"}: code

```
{using of=reader()}
```

## prints {"mode":"copy"}: code

```
{
  using of = reader();
}

```
