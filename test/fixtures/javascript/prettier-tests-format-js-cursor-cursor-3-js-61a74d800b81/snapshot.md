## tokenizes: tokens

```
const[8,13] name[14,15] =[16,17] num[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: VariableDeclaration[8,19] kind="const"
    declarations: VariableDeclarator[14,19]
      id: Identifier[14,15] name="y"
      init: Literal[18,19] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
const y = 5;
```

## prints {"mode":"minify"}: code

```
const y=5;
```

## prints {"mode":"copy"}: code

```


  

  const y = 5

```
