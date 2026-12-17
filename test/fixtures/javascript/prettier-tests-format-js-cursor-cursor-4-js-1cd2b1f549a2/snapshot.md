## tokenizes: tokens

```
const[4,9] name[10,11] =[12,13] num[14,15] const[23,28] name[29,30] =[31,32] num[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body[0]: VariableDeclaration[4,15] kind="const"
    declarations: VariableDeclarator[10,15]
      id: Identifier[10,11] name="y"
      init: Literal[14,15] value=5 raw="5"
  body[1]: VariableDeclaration[23,34] kind="const"
    declarations: VariableDeclarator[29,34]
      id: Identifier[29,30] name="z"
      init: Literal[33,34] value=9 raw="9"
```

## prints {"mode":"beautify"}: code

```
const y = 5;

const z = 9;
```

## prints {"mode":"minify"}: code

```
const y=5;const z=9;
```

## prints {"mode":"copy"}: code

```


  const y = 5

  

  const z = 9

```
