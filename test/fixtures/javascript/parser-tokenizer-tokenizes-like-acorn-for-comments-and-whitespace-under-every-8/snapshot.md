## tokenizes: tokens

```
name[0,1] </>/<=/>=[2,3] !/~[3,4] name[5,6] ;[6,7] name[8,9] </>/<=/>=[10,11] !/~[11,12] +/-[12,13] name[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body[0]: ExpressionStatement[0,7]
    expression: BinaryExpression[0,6] operator="<"
      left: Identifier[0,1] name="a"
      right: UnaryExpression[3,6] prefix operator="!"
        argument: Identifier[5,6] name="b"
  body[1]: ExpressionStatement[8,15]
    expression: BinaryExpression[8,15] operator="<"
      left: Identifier[8,9] name="a"
      right: UnaryExpression[11,15] prefix operator="!"
        argument: UnaryExpression[12,15] prefix operator="-"
          argument: Identifier[14,15] name="b"
```

## prints {"mode":"beautify"}: code

```
a < !b;
a < !-b;
```

## prints {"mode":"minify"}: code

```
a<!b;a<!-b;
```

## prints {"mode":"copy"}: code

```
a <! b; a <!- b
```
