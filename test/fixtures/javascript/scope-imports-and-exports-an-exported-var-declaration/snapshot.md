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

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
export var v;
```
