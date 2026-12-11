## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] num[8,10] ,[10,11] name[12,13] =[14,15] num[16,17] ,[17,18] name[19,20] =[21,22] num[23,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: VariableDeclaration[0,27] kind="let"
    declarations[0]: VariableDeclarator[4,10]
      id: Identifier[4,5] name="x"
      init: Literal[8,10] value=14 raw="14"
    declarations[1]: VariableDeclarator[12,17]
      id: Identifier[12,13] name="y"
      init: Literal[16,17] value=3 raw="3"
    declarations[2]: VariableDeclarator[19,27]
      id: Identifier[19,20] name="z"
      init: Literal[23,27] value=1977 raw="1977"
```

## prints {"mode":"beautify"}: code

```
let x = 14, y = 3, z = 1977;
```

## prints {"mode":"minify"}: code

```
let x=14,y=3,z=1977;
```

## prints {"mode":"copy"}: code

```
let x = 14, y = 3, z = 1977
```
