## tokenizes: tokens

```
export[0,6] var[7,10] name[11,12] =[12,13] num[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExportNamedDeclaration[0,14]
    declaration: VariableDeclaration[7,14] kind="var"
      declarations: VariableDeclarator[11,14]
        id: Identifier[11,12] name="p"
        init: Literal[13,14] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
export var p = 5;
```

## prints {"mode":"minify"}: code

```
export var p=5;
```

## prints {"mode":"copy"}: code

```
export var p=5
```
