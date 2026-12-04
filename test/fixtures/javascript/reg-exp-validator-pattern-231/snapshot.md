## tokenizes: tokens

```
regexp[0,11|1,9|10,11]=/[\w&&\d]/v ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: Literal[0,11] raw="/[\\w&&\\d]/v"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/[\w&&\d]/v;
```
