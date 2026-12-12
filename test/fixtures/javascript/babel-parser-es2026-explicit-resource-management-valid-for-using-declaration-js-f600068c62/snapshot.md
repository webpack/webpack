## tokenizes: tokens

```
{[0,1] for[4,7] ([8,9] name[9,14] name[15,20] =[21,22] name[23,29] ([29,30] )[30,31] ;[31,32] ;[32,33] )[33,34] ;[34,35] }[36,37] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: BlockStatement[0,37]
    body: ForStatement[4,35]
      init: VariableDeclaration[9,31] kind="using"
        declarations: VariableDeclarator[15,31]
          id: Identifier[15,20] name="basic"
          init: CallExpression[23,31]
            callee: Identifier[23,29] name="reader"
      body: EmptyStatement[34,35]
```

## prints {"mode":"beautify"}: code

```
{
  for (using basic = reader(); ;) ;
}
```

## prints {"mode":"minify"}: code

```
{for(using basic=reader();;);}
```

## prints {"mode":"copy"}: code

```
{
  for (using basic = reader();;);
}

```
