## tokenizes: tokens

```
regexp[0,10|1,2|3,10]=/a/dgimsvy ;[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: Literal[0,10] raw="/a/dgimsvy"
```

## prints {"mode":"beautify"}: code

```
/a/dgimsyv;
```

## prints {"mode":"copy"}: code

```
/a/dgimsvy;
```
