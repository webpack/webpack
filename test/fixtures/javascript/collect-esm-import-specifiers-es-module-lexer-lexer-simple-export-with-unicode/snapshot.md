## tokenizes: tokens

```
export[0,6] var[7,10] name[11,15] ,[15,16] name[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExportNamedDeclaration[0,17]
    declaration: VariableDeclaration[7,17] kind="var"
      declarations[0]: VariableDeclarator[11,15]
        id: Identifier[11,15] name="p𓀀s"
      declarations[1]: VariableDeclarator[16,17]
        id: Identifier[16,17] name="q"
```

## prints {"mode":"beautify"}: code

```
export var p𓀀s, q;
```

## prints {"mode":"minify"}: code

```
export var p𓀀s,q;
```

## prints {"mode":"copy"}: code

```
export var p𓀀s,q
```
