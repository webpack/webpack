## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[15,16] !/~[17,18] ([18,19] num[19,20] |[21,22] num[23,24] )[24,25] ;[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExportNamedDeclaration[0,26]
    declaration: VariableDeclaration[7,26] kind="const"
      declarations: VariableDeclarator[13,25]
        id: Identifier[13,14] name="n"
        init: UnaryExpression[17,25] prefix operator="~"
          argument: BinaryExpression[19,24] operator="|"
            left: Literal[19,20] value=1 raw="1"
            right: Literal[23,24] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
export const n = ~(1 | 2);
```

## prints {"mode":"minify"}: code

```
export const n=~(1|2);
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
export const n=-4;
```
