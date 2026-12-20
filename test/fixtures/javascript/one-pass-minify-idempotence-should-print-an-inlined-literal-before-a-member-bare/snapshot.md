## tokenizes: tokens

```
name[0,1] =[1,2] ([2,3] ([3,4] )[4,5] =>[5,7] num[7,9]=0.5 )[9,10] ([10,11] )[11,12] .[12,13] name[13,14] ,[14,15] name[15,16] =[16,17] ([17,18] ([18,19] )[19,20] =>[20,22] regexp[22,25|23,24]=/a/ )[25,26] ([26,27] )[27,28] .[28,29] name[29,35] ;[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ExpressionStatement[0,36]
    expression: SequenceExpression[0,35]
      expressions[0]: AssignmentExpression[0,14] operator="="
        left: Identifier[0,1] name="x"
        right: MemberExpression[2,14]
          object: CallExpression[2,12]
            callee: ArrowFunctionExpression[3,9] expression
              body: Literal[7,9] value=0.5 raw=".5"
          property: Identifier[13,14] name="a"
      expressions[1]: AssignmentExpression[15,35] operator="="
        left: Identifier[15,16] name="y"
        right: MemberExpression[17,35]
          object: CallExpression[17,28]
            callee: ArrowFunctionExpression[18,25] expression
              body: Literal[22,25] raw="/a/"
          property: Identifier[29,35] name="source"
```

## prints {"mode":"beautify"}: code

```
x = (() => .5)().a, y = (() => /a/)().source;
```

## prints {"mode":"minify"}: code

```
x=(()=>.5)().a,y=(()=>/a/)().source;
```

## prints {"mode":"copy"}: code

```
x=(()=>.5)().a,y=(()=>/a/)().source;
```
