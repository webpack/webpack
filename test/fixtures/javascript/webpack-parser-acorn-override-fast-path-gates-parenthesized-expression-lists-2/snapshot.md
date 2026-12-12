## tokenizes: tokens

```
([0,1] name[1,6] ,[6,7] ([8,9] name[9,15] )[15,16] ,[16,17] name[18,23] )[23,24] ;[24,25] ([26,27] name[27,33] ,[33,34] name[35,40] )[40,41] ;[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body[0]: ExpressionStatement[0,25]
    expression: SequenceExpression[1,23]
      expressions[0]: Identifier[1,6] name="first"
      expressions[1]: Identifier[9,15] name="second"
      expressions[2]: Identifier[18,23] name="third"
  body[1]: ExpressionStatement[26,42]
    expression: SequenceExpression[27,40]
      expressions[0]: Identifier[27,33] name="fourth"
      expressions[1]: Identifier[35,40] name="fifth"
```

## prints {"mode":"beautify"}: code

```
first, second, third;
fourth, fifth;
```

## prints {"mode":"minify"}: code

```
first,second,third;fourth,fifth;
```

## prints {"mode":"copy"}: code

```
(first, (second), third); (fourth, fifth);
```
