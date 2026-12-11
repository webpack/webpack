## tokenizes: tokens

```
if[0,2] ([2,3] !/~[3,4] ([4,5] name[5,6] ([6,7] )[7,8] ,[8,9] name[9,10] ([10,11] name[11,12] )[12,13] )[13,14] )[14,15] name[15,16] ([16,17] )[17,18] ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: IfStatement[0,19]
    test: UnaryExpression[3,14] prefix operator="!"
      argument: SequenceExpression[5,13]
        expressions[0]: CallExpression[5,8]
          callee: Identifier[5,6] name="a"
        expressions[1]: CallExpression[9,13]
          callee: Identifier[9,10] name="b"
          arguments: Identifier[11,12] name="c"
    consequent: ExpressionStatement[15,19]
      expression: CallExpression[15,18]
        callee: Identifier[15,16] name="d"
```

## prints {"mode":"beautify"}: code

```
if (!(a(), b(c))) d();
```

## prints {"mode":"minify"}: code

```
if(!(a(),b(c)))d();
```

## prints {"mode":"copy"}: code

```
if(!(a(),b(c)))d();
```
