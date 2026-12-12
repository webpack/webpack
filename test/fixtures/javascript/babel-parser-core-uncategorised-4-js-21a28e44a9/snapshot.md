## tokenizes: tokens

```
regexp[0,8|1,7]=/foobar/ end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: Literal[0,8] raw="/foobar/"
```

## prints {"mode":"beautify"}: code

```
/foobar/;
```

## prints {"mode":"copy"}: code

```
/foobar/
```
