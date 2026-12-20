## tokenizes: tokens

```
name[0,1] ++/--[2,4] name[4,5] ;[5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body[0]: ExpressionStatement[0,1]
    expression: Identifier[0,1] name="a"
  body[1]: ExpressionStatement[2,6]
    expression: UpdateExpression[2,5] prefix operator="++"
      argument: Identifier[4,5] name="b"
```

## prints {"mode":"beautify"}: code

```
a;
++b;
```

## prints {"mode":"minify"}: code

```
a;++b;
```

## prints {"mode":"copy"}: code

```
a
++b;
```
