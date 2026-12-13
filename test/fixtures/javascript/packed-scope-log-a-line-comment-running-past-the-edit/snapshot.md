## tokenizes: tokens

```
export[0,6] const[7,12] name[13,18] =[19,20] name[21,26] +/-[27,28] name[29,41] ;[42,43] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: ExportNamedDeclaration[0,43]
    declaration: VariableDeclaration[7,43] kind="const"
      declarations: VariableDeclarator[13,41]
        id: Identifier[13,18] name="value"
        init: BinaryExpression[21,41] operator="+"
          left: Identifier[21,26] name="VALUE"
          right: Identifier[29,41] name="externalName"
```

## prints {"mode":"beautify"}: code

```
export const value = VALUE + externalName;
```

## prints {"mode":"minify"}: code

```
export const value=VALUE+externalName;
```

## prints {"mode":"copy"}: code

```
export const value = VALUE + externalName
;

```
