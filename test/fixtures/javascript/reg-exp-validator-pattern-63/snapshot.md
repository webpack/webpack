## tokenizes: tokens

```
regexp[0,20|1,19]=/(a)\1(b)\2(c)\3\10/ ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: Literal[0,20] raw="/(a)\\1(b)\\2(c)\\3\\10/"
```

## prints {"mode":"beautify"}: code

```
/(a)\1(b)\2(c)\3\10/;
```
