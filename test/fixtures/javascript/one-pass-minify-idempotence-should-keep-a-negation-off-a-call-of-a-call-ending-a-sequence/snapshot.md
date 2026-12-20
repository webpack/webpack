## tokenizes: tokens

```
if[0,2] ([2,3] !/~[3,4] ([4,5] name[5,6] ([6,7] )[7,8] ,[8,9] name[9,10] ([10,11] name[11,12] )[12,13] ([13,14] name[14,15] )[15,16] )[16,17] )[17,18] name[18,19] ([19,20] )[20,21] ;[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: IfStatement[0,22]
    test: UnaryExpression[3,17] prefix operator="!"
      argument: SequenceExpression[5,16]
        expressions[0]: CallExpression[5,8]
          callee: Identifier[5,6] name="a"
        expressions[1]: CallExpression[9,16]
          callee: CallExpression[9,13]
            callee: Identifier[9,10] name="b"
            arguments: Identifier[11,12] name="c"
          arguments: Identifier[14,15] name="d"
    consequent: ExpressionStatement[18,22]
      expression: CallExpression[18,21]
        callee: Identifier[18,19] name="e"
```

## prints {"mode":"beautify"}: code

```
if (!(a(), b(c)(d))) e();
```

## prints {"mode":"minify"}: code

```
if(!(a(),b(c)(d)))e();
```

## prints {"mode":"copy"}: code

```
if(!(a(),b(c)(d)))e();
```
