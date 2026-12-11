## tokenizes: tokens

```
export[0,6] default[7,14] name[15,20] name[21,26] ;[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ExportDefaultDeclaration[0,27]
    declaration: AwaitExpression[15,26]
      argument: Identifier[21,26] name="using"
```

## prints {"mode":"beautify"}: code

```
export default await using;
```

## prints {"mode":"copy"}: code

```
export default await using;

```
