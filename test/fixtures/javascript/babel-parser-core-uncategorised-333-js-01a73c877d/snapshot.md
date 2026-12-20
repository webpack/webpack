## tokenizes: tokens

```
while[0,5] ([6,7] num[7,8] )[8,9] regexp[10,15|11,14]=/foo/ end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: WhileStatement[0,15]
    test: Literal[7,8] value=1 raw="1"
    body: ExpressionStatement[10,15]
      expression: Literal[10,15] raw="/foo/"
```

## prints {"mode":"beautify"}: code

```
while (1) /foo/;
```

## prints {"mode":"minify"}: code

```
while(1)/foo/;
```

## prints {"mode":"copy"}: code

```
while (1) /foo/
```
