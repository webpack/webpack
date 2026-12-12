## tokenizes: tokens

```
{[0,1] for[4,7] ([8,9] name[9,14] name[15,16] name[17,19] name[20,21] )[21,22] ;[22,23] }[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: BlockStatement[0,25]
    body: ForOfStatement[4,23]
      left: VariableDeclaration[9,16] kind="using"
        declarations: VariableDeclarator[15,16]
          id: Identifier[15,16] name="x"
      right: Identifier[20,21] name="y"
      body: EmptyStatement[22,23]
```

## prints {"mode":"beautify"}: code

```
{
  for (using x of y) ;
}
```

## prints {"mode":"minify"}: code

```
{for(using x of y);}
```

## prints {"mode":"copy"}: code

```
{
  for (using x of y);
}

```
