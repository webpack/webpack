## tokenizes: tokens

```
name[0,1] =[1,2] name[2,3] ?[3,4] name[4,12] :[12,13] ([13,14] name[14,15] ([15,16] num[16,17] )[17,18] ([18,19] num[19,20] )[20,21] ,[21,22] name[22,30] )[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ExpressionStatement[0,31]
    expression: AssignmentExpression[0,31] operator="="
      left: Identifier[0,1] name="x"
      right: ConditionalExpression[2,31]
        test: Identifier[2,3] name="a"
        consequent: Identifier[4,12] name="longName"
        alternate: SequenceExpression[14,30]
          expressions[0]: CallExpression[14,21]
            callee: CallExpression[14,18]
              callee: Identifier[14,15] name="f"
              arguments: Literal[16,17] value=1 raw="1"
            arguments: Literal[19,20] value=2 raw="2"
          expressions[1]: Identifier[22,30] name="longName"
```

## prints {"mode":"beautify"}: code

```
x = a ? longName : (f(1)(2), longName);
```

## prints {"mode":"minify"}: code

```
x=a?longName:(f(1)(2),longName);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
x=(a||f(1)(2),longName);
```

## prints {"mode":"copy"}: code

```
x=a?longName:(f(1)(2),longName)
```
