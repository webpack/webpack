## tokenizes: tokens

```
export[0,6] var[7,10] name[11,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExportNamedDeclaration[0,19]
    declaration: VariableDeclaration[7,19] kind="var"
      declarations: VariableDeclarator[11,19]
        id: Identifier[11,19] name="document"
```

## prints {"mode":"beautify"}: code

```
export var document;
```

## prints {"mode":"copy"}: code

```
export var document
```
