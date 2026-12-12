## tokenizes: tokens

```
export[0,6] default[7,14] name[15,18] ([18,19] )[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExportDefaultDeclaration[0,20]
    declaration: CallExpression[15,20]
      callee: Identifier[15,18] name="foo"
```

## prints {"mode":"beautify"}: code

```
export default foo();
```

## prints {"mode":"copy"}: code

```
export default foo()

```
