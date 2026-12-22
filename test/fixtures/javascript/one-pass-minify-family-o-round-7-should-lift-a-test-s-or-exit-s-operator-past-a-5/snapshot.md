## tokenizes: tokens

```
if[0,2] ([2,3] !/~[3,4] ([4,5] name[5,6] ([6,7] )[7,8] ,[8,9] !/~[9,10] ([10,11] name[11,12] +/-[12,13] name[13,14] )[14,15] )[15,16] )[16,17] name[17,18] ([18,19] )[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: IfStatement[0,20]
    test: UnaryExpression[3,16] prefix operator="!"
      argument: SequenceExpression[5,15]
        expressions[0]: CallExpression[5,8]
          callee: Identifier[5,6] name="a"
        expressions[1]: UnaryExpression[9,15] prefix operator="!"
          argument: BinaryExpression[11,14] operator="+"
            left: Identifier[11,12] name="b"
            right: Identifier[13,14] name="c"
    consequent: ExpressionStatement[17,20]
      expression: CallExpression[17,20]
        callee: Identifier[17,18] name="d"
```

## prints {"mode":"beautify"}: code

```
if (!(a(), !(b + c))) d();
```

## prints {"mode":"minify"}: code

```
if(!(a(),!(b+c)))d();
```

## prints {"mode":"copy"}: code

```
if(!(a(),!(b+c)))d()
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
(a(),!(b+c))||d();
```
