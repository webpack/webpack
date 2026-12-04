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

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/(a)\1(b)\2(c)\3\10/;
```
