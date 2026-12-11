## tokenizes: tokens

```
name[0,1] =[1,2] name[2,3] ?[3,4] name[4,12] :[12,13] ([13,14] name[14,15] ([15,16] num[16,17] )[17,18] ([18,19] num[19,20] ,[20,21] num[21,22] )[22,23] [[23,24] num[24,25] ][25,26] ,[26,27] name[27,35] )[35,36] ;[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: ExpressionStatement[0,37]
    expression: AssignmentExpression[0,36] operator="="
      left: Identifier[0,1] name="x"
      right: ConditionalExpression[2,36]
        test: Identifier[2,3] name="a"
        consequent: Identifier[4,12] name="longName"
        alternate: SequenceExpression[14,35]
          expressions[0]: MemberExpression[14,26] computed
            object: CallExpression[14,23]
              callee: CallExpression[14,18]
                callee: Identifier[14,15] name="f"
                arguments: Literal[16,17] value=1 raw="1"
              arguments[0]: Literal[19,20] value=2 raw="2"
              arguments[1]: Literal[21,22] value=3 raw="3"
            property: Literal[24,25] value=4 raw="4"
          expressions[1]: Identifier[27,35] name="longName"
```

## prints {"mode":"beautify"}: code

```
x = a ? longName : (f(1)(2, 3)[4], longName);
```

## prints {"mode":"minify"}: code

```
x=a?longName:(f(1)(2,3)[4],longName);
```

## prints {"mode":"copy"}: code

```
x=a?longName:(f(1)(2,3)[4],longName);
```
