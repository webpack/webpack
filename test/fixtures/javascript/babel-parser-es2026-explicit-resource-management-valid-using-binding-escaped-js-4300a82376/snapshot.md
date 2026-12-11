## tokenizes: tokens

```
{[0,1] name[2,7] name[8,15]="ab" =[16,17] name[18,19] ;[19,20] }[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: BlockStatement[0,22]
    body: VariableDeclaration[2,20] kind="using"
      declarations: VariableDeclarator[8,19]
        id: Identifier[8,15] name="ab"
        init: Identifier[18,19] name="c"
```

## prints {"mode":"beautify"}: code

```
{
  using ab = c;
}
```

## prints {"mode":"minify"}: code

```
{using ab=c}
```

## prints {"mode":"copy"}: code

```
{ using \u0061b = c; }

```
