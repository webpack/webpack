## tokenizes: tokens

```
name[0,1] +/-[2,3] name[4,5] &&[6,8] name[9,10] ;[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: LogicalExpression[0,10] operator="&&"
      left: BinaryExpression[0,5] operator="+"
        left: Identifier[0,1] name="a"
        right: Identifier[4,5] name="b"
      right: Identifier[9,10] name="c"
```

## prints {"mode":"beautify"}: code

```
a + b && c;
```

## prints {"mode":"minify"}: code

```
a+b&&c;
```

## parses {"entry":"parse","options":{"ranges":false}}: estree

```
Program[0,11](body=[ExpressionStatement[0,11](expression=LogicalExpression[0,10](left=BinaryExpression[0,5](left=Identifier[0,1](name="a") operator="+" right=Identifier[4,5](name="b")) operator="&&" right=Identifier[9,10](name="c")))] sourceType="script")
```
