## tokenizes: tokens

```
export[0,6] const[7,12] name[13,18] =[19,20] num[21,22] ;[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExportNamedDeclaration[0,23]
    declaration: VariableDeclaration[7,23] kind="const"
      declarations: VariableDeclarator[13,22]
        id: Identifier[13,18] name="value"
        init: Literal[21,22] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export const value = 1;
```

## prints {"mode":"minify"}: code

```
export const value=1;
```

## prints {"mode":"copy"}: code

```
export const value = 1;

```
