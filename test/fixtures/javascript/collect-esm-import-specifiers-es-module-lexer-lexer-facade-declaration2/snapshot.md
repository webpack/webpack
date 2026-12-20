## tokenizes: tokens

```
export[0,6] var[7,10] name[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExportNamedDeclaration[0,12]
    declaration: VariableDeclaration[7,12] kind="var"
      declarations: VariableDeclarator[11,12]
        id: Identifier[11,12] name="p"
```

## prints {"mode":"beautify"}: code

```
export var p;
```

## prints {"mode":"copy"}: code

```
export var p
```
