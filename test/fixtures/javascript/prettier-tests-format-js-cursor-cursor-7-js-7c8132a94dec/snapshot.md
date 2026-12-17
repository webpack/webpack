## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] num[10,11] const[14,19] name[20,21] =[22,23] num[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body[0]: VariableDeclaration[0,11] kind="const"
    declarations: VariableDeclarator[6,11]
      id: Identifier[6,7] name="y"
      init: Literal[10,11] value=5 raw="5"
  body[1]: VariableDeclaration[14,25] kind="const"
    declarations: VariableDeclarator[20,25]
      id: Identifier[20,21] name="z"
      init: Literal[24,25] value=9 raw="9"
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
