## tokenizes: tokens

```
export[0,6] var[7,10] [[11,12] ,[12,13] name[14,15] ][15,16] =[17,18] name[19,20] ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExportNamedDeclaration[0,21]
    declaration: VariableDeclaration[7,21] kind="var"
      declarations: VariableDeclarator[11,20]
        id: ArrayPattern[11,16]
          elements[0]: null
          elements[1]: Identifier[14,15] name="a"
        init: Identifier[19,20] name="b"
```

## prints {"mode":"beautify"}: code

```
export var [, a] = b;
```

## prints {"mode":"minify"}: code

```
export var[,a]=b;
```
