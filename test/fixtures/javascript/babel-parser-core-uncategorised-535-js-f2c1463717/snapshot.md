## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] num[10,12] ,[12,13] name[14,15] =[16,17] num[18,19] ,[19,20] name[21,22] =[23,24] num[25,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: VariableDeclaration[0,29] kind="const"
    declarations[0]: VariableDeclarator[6,12]
      id: Identifier[6,7] name="x"
      init: Literal[10,12] value=14 raw="14"
    declarations[1]: VariableDeclarator[14,19]
      id: Identifier[14,15] name="y"
      init: Literal[18,19] value=3 raw="3"
    declarations[2]: VariableDeclarator[21,29]
      id: Identifier[21,22] name="z"
      init: Literal[25,29] value=1977 raw="1977"
```

## prints {"mode":"beautify"}: code

```
const x = 14, y = 3, z = 1977;
```

## prints {"mode":"minify"}: code

```
const x=14,y=3,z=1977;
```

## prints {"mode":"copy"}: code

```
const x = 14, y = 3, z = 1977
```
