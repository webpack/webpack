## tokenizes: tokens

```
name[0,1] ?[1,2] name[2,10] ([10,11] )[11,12] :[12,13] ([13,14] name[14,15] ([15,16] )[16,17] ,[17,18] name[18,26] ([26,27] )[27,28] )[28,29] ;[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ExpressionStatement[0,30]
    expression: ConditionalExpression[0,29]
      test: Identifier[0,1] name="c"
      consequent: CallExpression[2,12]
        callee: Identifier[2,10] name="longName"
      alternate: SequenceExpression[14,28]
        expressions[0]: CallExpression[14,17]
          callee: Identifier[14,15] name="g"
        expressions[1]: CallExpression[18,28]
          callee: Identifier[18,26] name="longName"
```

## prints {"mode":"beautify"}: code

```
c ? longName() : (g(), longName());
```

## prints {"mode":"minify"}: code

```
c?longName():(g(),longName());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
c||g(),longName();
```

## prints {"mode":"copy"}: code

```
c?longName():(g(),longName());

```
