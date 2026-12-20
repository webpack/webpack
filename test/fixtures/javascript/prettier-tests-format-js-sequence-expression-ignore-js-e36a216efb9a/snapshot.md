## tokenizes: tokens

```
+/-[0,1] comment[4,22|6,22|4,6]// ([25,26] ([31,32] name[39,44] )[49,50] ,[55,56] ([61,62] name[69,73] )[78,79] )[82,83] ;[84,85] end=86
```

## parses: tree

```
Program[0,86] sourceType="module"
  body: ExpressionStatement[0,85]
    expression: UnaryExpression[0,83] prefix operator="+"
      argument: SequenceExpression[31,79]
        expressions[0]: Identifier[39,44] name="first"
        expressions[1]: Identifier[69,73] name="last"
```

## prints {"mode":"beautify"}: code

```
+(first, last);
```

## prints {"mode":"minify"}: code

```
+(first,last);
```

## prints {"mode":"copy"}: code

```
+
  // prettier-ignore
  (
    (
      first
    )
    ,
    (
      last
    )
  )
;

```
