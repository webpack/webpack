## tokenizes: tokens

```
{[0,1] name[2,5] name[6,7] }[8,9] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: BlockStatement[0,9]
    body: VariableDeclaration[2,7] kind="let"
      declarations: VariableDeclarator[6,7]
        id: Identifier[6,7] name="x"
```

## prints {"mode":"beautify"}: code

```
{
  let x;
}
```

## prints {"mode":"minify"}: code

```
{let x}
```

## prints {"mode":"copy"}: code

```
{ let x }

```
