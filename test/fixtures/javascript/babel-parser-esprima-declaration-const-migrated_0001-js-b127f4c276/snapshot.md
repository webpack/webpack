## tokenizes: tokens

```
{[0,1] const[2,7] name[8,9] =[10,11] num[12,14] }[15,16] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: BlockStatement[0,16]
    body: VariableDeclaration[2,14] kind="const"
      declarations: VariableDeclarator[8,14]
        id: Identifier[8,9] name="x"
        init: Literal[12,14] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
{
  const x = 42;
}
```

## prints {"mode":"minify"}: code

```
{const x=42}
```

## prints {"mode":"copy"}: code

```
{ const x = 42 }

```
