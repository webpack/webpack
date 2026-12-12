## tokenizes: tokens

```
name[0,1] name[6,7] ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body[0]: ExpressionStatement[0,1]
    expression: Identifier[0,1] name="a"
  body[1]: ExpressionStatement[6,8]
    expression: Identifier[6,7] name="b"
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
a 
   b;
```
