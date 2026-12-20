## tokenizes: tokens

```
name[0,1] name[2,3] end=3
```

## parses: tree

```
Program[0,3] sourceType="module"
  body[0]: ExpressionStatement[0,1]
    expression: Identifier[0,1] name="a"
  body[1]: ExpressionStatement[2,3]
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
a b
```
