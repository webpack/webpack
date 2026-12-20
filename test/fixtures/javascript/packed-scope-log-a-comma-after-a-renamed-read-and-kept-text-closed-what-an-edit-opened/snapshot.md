## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[15,16] ([17,18] name[18,19] )[19,20] +/-[21,22] name[23,24] +/-[25,26] name[27,28] ;[28,29] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExportNamedDeclaration[0,29]
    declaration: VariableDeclaration[7,29] kind="const"
      declarations: VariableDeclarator[13,28]
        id: Identifier[13,14] name="a"
        init: BinaryExpression[17,28] operator="+"
          left: BinaryExpression[17,24] operator="+"
            left: Identifier[18,19] name="x"
            right: Identifier[23,24] name="y"
          right: Identifier[27,28] name="z"
```

## prints {"mode":"beautify"}: code

```
export const a = x + y + z;
```

## prints {"mode":"minify"}: code

```
export const a=x+y+z;
```

## prints {"mode":"copy"}: code

```
export const a = (x) + y + z;

```
