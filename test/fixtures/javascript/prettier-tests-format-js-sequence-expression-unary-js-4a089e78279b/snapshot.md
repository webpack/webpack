## tokenizes: tokens

```
!/~[0,1] ([1,2] name[2,3] ,[3,4] name[5,6] )[6,7] ;[7,8] !/~[9,10] ([10,11] name[11,30] ,[30,31] name[32,51] ,[51,52] name[53,72] ,[72,73] name[74,93] )[93,94] ;[94,95] end=96
```

## parses: tree

```
Program[0,96] sourceType="module"
  body[0]: ExpressionStatement[0,8]
    expression: UnaryExpression[0,7] prefix operator="!"
      argument: SequenceExpression[2,6]
        expressions[0]: Identifier[2,3] name="a"
        expressions[1]: Identifier[5,6] name="b"
  body[1]: ExpressionStatement[9,95]
    expression: UnaryExpression[9,94] prefix operator="!"
      argument: SequenceExpression[11,93]
        expressions[0]: Identifier[11,30] name="aLongIdentifierName"
        expressions[1]: Identifier[32,51] name="aLongIdentifierName"
        expressions[2]: Identifier[53,72] name="aLongIdentifierName"
        expressions[3]: Identifier[74,93] name="aLongIdentifierName"
```

## prints {"mode":"beautify"}: code

```
!(a, b);
!(
  aLongIdentifierName,
  aLongIdentifierName,
  aLongIdentifierName,
  aLongIdentifierName
);
```

## prints {"mode":"minify"}: code

```
!(a,b);!(aLongIdentifierName,aLongIdentifierName,aLongIdentifierName,aLongIdentifierName);
```

## prints {"mode":"copy"}: code

```
!(a, b);
!(aLongIdentifierName, aLongIdentifierName, aLongIdentifierName, aLongIdentifierName);

```
