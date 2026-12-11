## tokenizes: tokens

```
export[0,6] default[7,14] name[15,19] ??[20,22] num[23,25] ;[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExportDefaultDeclaration[0,26]
    declaration: LogicalExpression[15,25] operator="??"
      left: Identifier[15,19] name="from"
      right: Literal[23,25] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
export default from ?? 42;
```

## prints {"mode":"minify"}: code

```
export default from??42;
```

## prints {"mode":"copy"}: code

```
export default from ?? 42;

```
