## tokenizes: tokens

```
export[0,6] default[7,14] ([15,16] num[16,17] ,[17,18] num[19,20] )[20,21] ;[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExportDefaultDeclaration[0,22]
    declaration: SequenceExpression[16,20]
      expressions[0]: Literal[16,17] value=1 raw="1"
      expressions[1]: Literal[19,20] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
export default (1, 2);
```

## prints {"mode":"minify"}: code

```
export default(1,2);
```

## prints {"mode":"copy"}: code

```
export default (1,
2);

```
