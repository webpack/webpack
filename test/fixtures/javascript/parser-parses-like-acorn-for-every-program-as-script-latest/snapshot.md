## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ,[9,10] name[11,12] ;[12,13] name[14,17] name[18,19] =[20,21] num[22,23] ;[23,24] const[25,30] name[31,32] =[33,34] num[35,36] ;[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations[0]: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=1 raw="1"
    declarations[1]: VariableDeclarator[11,12]
      id: Identifier[11,12] name="b"
  body[1]: VariableDeclaration[14,24] kind="let"
    declarations: VariableDeclarator[18,23]
      id: Identifier[18,19] name="c"
      init: Literal[22,23] value=2 raw="2"
  body[2]: VariableDeclaration[25,37] kind="const"
    declarations: VariableDeclarator[31,36]
      id: Identifier[31,32] name="d"
      init: Literal[35,36] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
var a = 1, b;
let c = 2;
const d = 3;
```

## prints {"mode":"minify"}: code

```
var a=1,b;let c=2;const d=3;
```

## prints {"mode":"copy"}: code

```
var a = 1, b; let c = 2; const d = 3;
```
