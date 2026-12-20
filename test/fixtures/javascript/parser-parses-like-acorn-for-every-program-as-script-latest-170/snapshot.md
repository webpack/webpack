## tokenizes: tokens

```
export[0,6] default[7,14] ([15,16] name[16,17] ,[17,18] name[19,20] )[20,21] ;[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExportDefaultDeclaration[0,22]
    declaration: SequenceExpression[16,20]
      expressions[0]: Identifier[16,17] name="a"
      expressions[1]: Identifier[19,20] name="b"
```

## prints {"mode":"beautify"}: code

```
export default (a, b);
```

## prints {"mode":"minify"}: code

```
export default(a,b);
```
