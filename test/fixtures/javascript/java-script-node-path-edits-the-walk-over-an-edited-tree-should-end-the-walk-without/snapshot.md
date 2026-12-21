## tokenizes: tokens

```
name[0,1] ;[1,2] name[2,3] ;[3,4] name[4,5] ;[5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body[0]: ExpressionStatement[0,2]
    expression: Identifier[0,1] name="a"
  body[1]: ExpressionStatement[2,4]
    expression: Identifier[2,3] name="b"
  body[2]: ExpressionStatement[4,6]
    expression: Identifier[4,5] name="c"
```

## prints {"mode":"beautify"}: code

```
a;
b;
c;
```

## prints {"mode":"minify"}: code

```
a;b;c;
```

## prints {"mode":"copy"}: code

```
a;b;c;
```

## prints {"visit":{"types":["Identifier"],"fields":["source"],"exit":false,"at":[{"type":"Identifier","name":"b","do":"stop"}]}}: visits

```
Identifier[0,1] source="a"
Identifier[2,3] source="b" !stop
```
