## tokenizes: tokens

```
{[0,1] name[4,9] name[10,15] =[16,17] name[18,20] ;[20,21] for[24,27] ([28,29] name[29,34] name[35,40] name[41,43] name[44,46] )[46,47] ;[47,48] }[49,50] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body: BlockStatement[0,50]
    body[0]: VariableDeclaration[4,21] kind="using"
      declarations: VariableDeclarator[10,20]
        id: Identifier[10,15] name="using"
        init: Identifier[18,20] name="of"
    body[1]: ForOfStatement[24,48]
      left: VariableDeclaration[29,40] kind="using"
        declarations: VariableDeclarator[35,40]
          id: Identifier[35,40] name="using"
      right: Identifier[44,46] name="of"
      body: EmptyStatement[47,48]
```

## prints {"mode":"beautify"}: code

```
{
  using using = of;
  for (using using of of) ;
}
```

## prints {"mode":"minify"}: code

```
{using using=of;for(using using of of);}
```

## prints {"mode":"copy"}: code

```
{
  using using = of;
  for (using using of of);
}

```
