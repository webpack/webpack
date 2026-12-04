## tokenizes: tokens

```
regexp[0,11|1,9|10,11]=/[^\q{a}]/v ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: Literal[0,11] raw="/[^\\q{a}]/v"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/[^\q{a}]/v;
```
