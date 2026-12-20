## tokenizes: tokens

```
regexp[0,4|1,2|3,4]=/a/d end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: Literal[0,4] raw="/a/d"
```

## prints {"mode":"beautify"}: code

```
/a/d;
```

## prints {"mode":"copy"}: code

```
/a/d
```
