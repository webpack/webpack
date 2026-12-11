## tokenizes: tokens

```
regexp[0,6|1,3|4,6]=/.*/ms ;[6,7] regexp[8,14|9,11|12,14]=/.*/my ;[14,15] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body[0]: ExpressionStatement[0,7]
    expression: Literal[0,6] raw="/.*/ms"
  body[1]: ExpressionStatement[8,15]
    expression: Literal[8,14] raw="/.*/my"
```

## prints {"mode":"beautify"}: code

```
/.*/ms;
/.*/my;
```

## prints {"mode":"minify"}: code

```
/.*/ms;/.*/my;
```

## prints {"mode":"copy"}: code

```
/.*/ms;
/.*/my;

```
