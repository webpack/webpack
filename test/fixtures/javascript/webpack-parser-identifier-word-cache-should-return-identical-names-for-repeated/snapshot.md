## tokenizes: tokens

```
name[0,3] +/-[4,5] name[6,9] +/-[10,11] name[12,13] +/-[14,15] name[16,39] ;[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: ExpressionStatement[0,40]
    expression: BinaryExpression[0,39] operator="+"
      left: BinaryExpression[0,13] operator="+"
        left: BinaryExpression[0,9] operator="+"
          left: Identifier[0,3] name="foo"
          right: Identifier[6,9] name="foo"
        right: Identifier[12,13] name="f"
      right: Identifier[16,39] name="averyveryLongIdentifier"
```

## prints {"mode":"beautify"}: code

```
foo + foo + f + averyveryLongIdentifier;
```

## prints {"mode":"minify"}: code

```
foo+foo+f+averyveryLongIdentifier;
```
