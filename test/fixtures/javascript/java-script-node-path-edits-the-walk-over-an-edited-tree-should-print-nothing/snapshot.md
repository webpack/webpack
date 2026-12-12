## tokenizes: tokens

```
name[0,1] ;[1,2] name[2,3] ;[3,4] end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body[0]: ExpressionStatement[0,2]
    expression: Identifier[0,1] name="a"
  body[1]: ExpressionStatement[2,4]
    expression: Identifier[2,3] name="b"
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

## prints {"mode":"copy"}: code

```
a;b;
```
