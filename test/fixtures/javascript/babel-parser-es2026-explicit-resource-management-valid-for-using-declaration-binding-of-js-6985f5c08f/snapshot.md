## tokenizes: tokens

```
{[0,1] for[4,7] ([8,9] name[9,14] name[15,17] =[18,19] name[20,26] ([26,27] )[27,28] ;[28,29] ;[29,30] )[30,31] ;[31,32] }[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: BlockStatement[0,34]
    body: ForStatement[4,32]
      init: VariableDeclaration[9,28] kind="using"
        declarations: VariableDeclarator[15,28]
          id: Identifier[15,17] name="of"
          init: CallExpression[20,28]
            callee: Identifier[20,26] name="reader"
      body: EmptyStatement[31,32]
```

## prints {"mode":"beautify"}: code

```
{
  for (using of = reader(); ;) ;
}
```

## prints {"mode":"minify"}: code

```
{for(using of=reader();;);}
```

## prints {"mode":"copy"}: code

```
{
  for (using of = reader();;);
}

```
