## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] ?[3,4] num[4,5] :[5,6] name[6,7] ?[7,8] num[8,9] :[9,10] ([10,11] name[11,12] =[12,13] name[13,14] ([14,15] )[15,16] )[16,17] ?[17,18] num[18,19] :[19,20] num[20,21] ,[21,22] name[22,23] ?[23,24] name[24,25] ?[25,26] name[26,27] ??[27,29] name[29,30] ?[30,31] num[31,32] :[32,33] num[33,34] :[34,35] num[35,36] :[36,37] num[37,38] )[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ExpressionStatement[0,39]
    expression: CallExpression[0,39]
      callee: Identifier[0,1] name="f"
      arguments[0]: ConditionalExpression[2,21]
        test: Identifier[2,3] name="a"
        consequent: Literal[4,5] value=1 raw="1"
        alternate: ConditionalExpression[6,21]
          test: Identifier[6,7] name="b"
          consequent: Literal[8,9] value=1 raw="1"
          alternate: ConditionalExpression[10,21]
            test: AssignmentExpression[11,16] operator="="
              left: Identifier[11,12] name="c"
              right: CallExpression[13,16]
                callee: Identifier[13,14] name="g"
            consequent: Literal[18,19] value=1 raw="1"
            alternate: Literal[20,21] value=2 raw="2"
      arguments[1]: ConditionalExpression[22,38]
        test: Identifier[22,23] name="a"
        consequent: ConditionalExpression[24,36]
          test: Identifier[24,25] name="b"
          consequent: ConditionalExpression[26,34]
            test: LogicalExpression[26,30] operator="??"
              left: Identifier[26,27] name="c"
              right: Identifier[29,30] name="d"
            consequent: Literal[31,32] value=1 raw="1"
            alternate: Literal[33,34] value=2 raw="2"
          alternate: Literal[35,36] value=2 raw="2"
        alternate: Literal[37,38] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
f(a ? 1 : b ? 1 : (c = g()) ? 1 : 2, a ? b ? c ?? d ? 1 : 2 : 2 : 2);
```

## prints {"mode":"minify"}: code

```
f(a?1:b?1:(c=g())?1:2,a?b?c??d?1:2:2:2);
```

## prints {"mode":"copy"}: code

```
f(a?1:b?1:(c=g())?1:2,a?b?c??d?1:2:2:2)
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
f(a||b||(c=g())?1:2,a&&b&&(c??d)?1:2);
```
