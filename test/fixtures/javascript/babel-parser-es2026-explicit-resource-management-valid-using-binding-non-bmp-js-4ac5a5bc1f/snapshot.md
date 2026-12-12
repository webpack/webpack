## tokenizes: tokens

```
{[0,1] name[2,7] name[8,10] =[11,12] name[13,16] ([16,17] )[17,18] ;[18,19] }[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: BlockStatement[0,21]
    body: VariableDeclaration[2,19] kind="using"
      declarations: VariableDeclarator[8,18]
        id: Identifier[8,10] name="𠮷"
        init: CallExpression[13,18]
          callee: Identifier[13,16] name="foo"
```

## prints {"mode":"beautify"}: code

```
{
  using 𠮷 = foo();
}
```

## prints {"mode":"minify"}: code

```
{using 𠮷=foo()}
```

## prints {"mode":"copy"}: code

```
{ using 𠮷 = foo(); }

```
