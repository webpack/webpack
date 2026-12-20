## tokenizes: tokens

```
name[0,1] !/~[2,3] name[3,4] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body[0]: ExpressionStatement[0,1]
    expression: Identifier[0,1] name="a"
  body[1]: ExpressionStatement[2,4]
    expression: UnaryExpression[2,4] prefix operator="!"
      argument: Identifier[3,4] name="b"
```

## prints {"mode":"beautify"}: code

```
a;
!b;
```

## prints {"mode":"minify"}: code

```
a;!b;
```

## prints {"mode":"copy"}: code

```
a
!b

```
