## tokenizes: tokens

```
export[0,6] const[7,12] name[13,21] =[22,23] {[24,25] }[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExportNamedDeclaration[0,27]
    declaration: VariableDeclaration[7,27] kind="const"
      declarations: VariableDeclarator[13,27]
        id: Identifier[13,21] name="document"
        init: ObjectExpression[24,27]
```

## prints {"mode":"beautify"}: code

```
export const document = {};
```

## prints {"mode":"minify"}: code

```
export const document={};
```

## prints {"mode":"copy"}: code

```
export const document = { }
```
