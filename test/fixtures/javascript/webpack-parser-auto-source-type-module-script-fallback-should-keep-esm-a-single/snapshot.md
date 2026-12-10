## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[15,16] num[17,18] ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExportNamedDeclaration[0,19]
    declaration: VariableDeclaration[7,19] kind="const"
      declarations: VariableDeclarator[13,18]
        id: Identifier[13,14] name="x"
        init: Literal[17,18] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export const x = 1;
```

## prints {"mode":"minify"}: code

```
export const x=1;
```
