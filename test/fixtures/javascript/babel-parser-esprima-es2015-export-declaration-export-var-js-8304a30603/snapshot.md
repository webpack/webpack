## tokenizes: tokens

```
export[0,6] var[7,10] name[11,14] ;[14,15] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExportNamedDeclaration[0,15]
    declaration: VariableDeclaration[7,15] kind="var"
      declarations: VariableDeclarator[11,14]
        id: Identifier[11,14] name="bar"
```

## prints {"mode":"beautify"}: code

```
export var bar;
```

## prints {"mode":"copy"}: code

```
export var bar;

```
