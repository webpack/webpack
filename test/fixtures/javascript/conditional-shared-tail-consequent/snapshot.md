## tokenizes: tokens

```
name[0,1] ?[1,2] ([2,3] name[3,4] ([4,5] )[5,6] ,[6,7] name[7,15] ([15,16] )[16,17] )[17,18] :[18,19] name[19,27] ([27,28] )[28,29] ;[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ExpressionStatement[0,30]
    expression: ConditionalExpression[0,29]
      test: Identifier[0,1] name="c"
      consequent: SequenceExpression[3,17]
        expressions[0]: CallExpression[3,6]
          callee: Identifier[3,4] name="g"
        expressions[1]: CallExpression[7,17]
          callee: Identifier[7,15] name="longName"
      alternate: CallExpression[19,29]
        callee: Identifier[19,27] name="longName"
```

## prints {"mode":"beautify"}: code

```
c ? (g(), longName()) : longName();
```

## prints {"mode":"minify"}: code

```
c?(g(),longName()):longName();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
c&&g(),longName();
```

## prints {"mode":"copy"}: code

```
c?(g(),longName()):longName();

```
