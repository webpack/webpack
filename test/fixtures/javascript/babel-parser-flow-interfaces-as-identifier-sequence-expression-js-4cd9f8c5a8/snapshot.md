## tokenizes: tokens

```
([0,1] name[1,10] ,[10,11] string[12,17|13,16]="foo" )[17,18] ;[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="script"
  body: ExpressionStatement[0,19]
    expression: SequenceExpression[1,17]
      expressions[0]: Identifier[1,10] name="interface"
      expressions[1]: Literal[12,17] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'interface' is reserved (1:1)
```
