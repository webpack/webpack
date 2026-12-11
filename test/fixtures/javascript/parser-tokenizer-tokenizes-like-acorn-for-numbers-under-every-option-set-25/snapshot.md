## tokenizes: tokens

```
num[0,2]=1 end=2
```

## parses: tree

```
Program[0,2] sourceType="module"
  body: ExpressionStatement[0,2]
    expression: Literal[0,2] value=1 raw="1."
```

## prints {"mode":"beautify"}: code

```
1;
```

## prints {"mode":"copy"}: code

```
1.
```
