## tokenizes: tokens

```
const[0,5] name[6,17] =[18,19] num[20,21] ;[21,22] name[23,26] name[27,30] =[31,32] num[33,34] ;[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body[0]: VariableDeclaration[0,22] kind="const"
    declarations: VariableDeclarator[6,21]
      id: Identifier[6,17] name="instanceofX"
      init: Literal[20,21] value=1 raw="1"
  body[1]: VariableDeclaration[23,35] kind="let"
    declarations: VariableDeclarator[27,34]
      id: Identifier[27,30] name="doX"
      init: Literal[33,34] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
const instanceofX = 1;
let doX = 2;
```

## prints {"mode":"minify"}: code

```
const instanceofX=1;let doX=2;
```

## prints {"mode":"copy"}: code

```
const instanceofX = 1; let doX = 2;
```
