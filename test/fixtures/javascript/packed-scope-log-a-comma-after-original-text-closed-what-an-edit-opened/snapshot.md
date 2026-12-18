## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[15,16] ([17,18] name[18,19] )[19,20] +/-[21,22] name[23,24] ;[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExportNamedDeclaration[0,25]
    declaration: VariableDeclaration[7,25] kind="const"
      declarations: VariableDeclarator[13,24]
        id: Identifier[13,14] name="a"
        init: BinaryExpression[17,24] operator="+"
          left: Identifier[18,19] name="x"
          right: Identifier[23,24] name="y"
```

## prints {"mode":"beautify"}: code

```
export const a = x + y;
```

## prints {"mode":"minify"}: code

```
export const a=x+y;
```

## prints {"mode":"copy"}: code

```
export const a = (x) + y;

```
