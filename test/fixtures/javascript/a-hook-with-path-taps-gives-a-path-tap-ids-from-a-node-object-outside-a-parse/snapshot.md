## tokenizes: tokens

```
name[0,1] ;[1,2] name[3,4] ;[4,5] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body[0]: ExpressionStatement[0,2]
    expression: Identifier[0,1] name="a"
  body[1]: ExpressionStatement[3,5]
    expression: Identifier[3,4] name="b"
```

## prints {"mode":"beautify"}: code

```
a;
b;
```

## prints {"mode":"minify"}: code

```
a;b;
```
