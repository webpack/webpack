## tokenizes: tokens

```
regexp[0,11|1,9|10,11]=/[\q{ab}]/v ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: Literal[0,11] raw="/[\\q{ab}]/v"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/[\q{ab}]/v;
```
