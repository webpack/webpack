## tokenizes: tokens

```
{[0,1] name[2,5] name[6,7] =[8,9] num[10,12] }[13,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: BlockStatement[0,14]
    body: VariableDeclaration[2,12] kind="let"
      declarations: VariableDeclarator[6,12]
        id: Identifier[6,7] name="x"
        init: Literal[10,12] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
{
  let x = 42;
}
```

## prints {"mode":"minify"}: code

```
{let x=42}
```

## prints {"mode":"copy"}: code

```
{ let x = 42 }

```
