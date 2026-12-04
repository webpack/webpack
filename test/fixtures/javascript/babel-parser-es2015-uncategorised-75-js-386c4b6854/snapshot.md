## tokenizes: tokens

```
export[0,6] name[7,10] name[11,19] =[20,21] {[22,23] }[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExportNamedDeclaration[0,25]
    declaration: VariableDeclaration[7,25] kind="let"
      declarations: VariableDeclarator[11,25]
        id: Identifier[11,19] name="document"
        init: ObjectExpression[22,25]
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
export let document={};
```
