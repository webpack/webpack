## tokenizes: tokens

```
{[0,1] name[4,9] name[10,11] name[14,16] }[17,18] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: BlockStatement[0,18]
    body[0]: VariableDeclaration[4,11] kind="using"
      declarations: VariableDeclarator[10,11]
        id: Identifier[10,11] name="x"
    body[1]: ExpressionStatement[14,16]
      expression: Identifier[14,16] name="of"
```

## prints {"mode":"beautify"}: code

```
{
  using x;
  of;
}
```

## prints {"mode":"minify"}: code

```
{using x;of}
```

## prints {"mode":"copy"}: code

```
{
  using x
  of
}

```
