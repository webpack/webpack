## tokenizes: tokens

```
export[0,6] default[7,14] name[15,19] ([20,21] name[21,24] )[24,25] ;[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExportDefaultDeclaration[0,26]
    declaration: CallExpression[15,25]
      callee: Identifier[15,19] name="from"
      arguments: Identifier[21,24] name="bar"
```

## prints {"mode":"beautify"}: code

```
export default from(bar);
```

## prints {"mode":"copy"}: code

```
export default from (bar);

```
