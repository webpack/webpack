## tokenizes: tokens

```
name[0,1] +/-[2,3] name[4,5] *[6,7] name[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: BinaryExpression[0,9] operator="+"
      left: Identifier[0,1] name="a"
      right: BinaryExpression[4,9] operator="*"
        left: Identifier[4,5] name="b"
        right: Identifier[8,9] name="c"
```

## prints {"mode":"beautify"}: code

```
a + b * c;
```

## prints {"mode":"minify"}: code

```
a+b*c;
```

## prints {"mode":"copy"}: code

```
a + b * c
```
