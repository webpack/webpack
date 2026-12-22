## tokenizes: tokens

```
export[0,6] var[7,10] name[11,12] ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExportNamedDeclaration[0,13]
    declaration: VariableDeclaration[7,13] kind="var"
      declarations: VariableDeclarator[11,12]
        id: Identifier[11,12] name="v"
```

## prints {"mode":"beautify"}: code

```
export var v;
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    v [11,12]
```
