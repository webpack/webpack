## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] ?[3,4] name[4,5] ?[5,6] num[6,7] :[7,8] name[8,9] ?[9,10] name[10,11] ?[11,12] num[12,13] :[13,14] num[14,15] :[15,16] num[16,17] :[17,18] num[18,19] ,[19,20] name[20,21] ?[21,22] num[22,23] :[23,24] name[24,25] ?[25,26] name[26,27] ?[27,28] num[28,29] :[29,30] name[30,31] ?[31,32] num[32,33] :[33,34] num[34,35] :[35,36] num[36,37] )[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: ExpressionStatement[0,38]
    expression: CallExpression[0,38]
      callee: Identifier[0,1] name="f"
      arguments[0]: ConditionalExpression[2,19]
        test: Identifier[2,3] name="a"
        consequent: ConditionalExpression[4,17]
          test: Identifier[4,5] name="b"
          consequent: Literal[6,7] value=1 raw="1"
          alternate: ConditionalExpression[8,17]
            test: Identifier[8,9] name="c"
            consequent: ConditionalExpression[10,15]
              test: Identifier[10,11] name="d"
              consequent: Literal[12,13] value=1 raw="1"
              alternate: Literal[14,15] value=2 raw="2"
            alternate: Literal[16,17] value=2 raw="2"
        alternate: Literal[18,19] value=2 raw="2"
      arguments[1]: ConditionalExpression[20,37]
        test: Identifier[20,21] name="a"
        consequent: Literal[22,23] value=1 raw="1"
        alternate: ConditionalExpression[24,37]
          test: Identifier[24,25] name="b"
          consequent: ConditionalExpression[26,35]
            test: Identifier[26,27] name="c"
            consequent: Literal[28,29] value=1 raw="1"
            alternate: ConditionalExpression[30,35]
              test: Identifier[30,31] name="d"
              consequent: Literal[32,33] value=1 raw="1"
              alternate: Literal[34,35] value=2 raw="2"
          alternate: Literal[36,37] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
f(a ? b ? 1 : c ? d ? 1 : 2 : 2 : 2, a ? 1 : b ? c ? 1 : d ? 1 : 2 : 2);
```

## prints {"mode":"minify"}: code

```
f(a?b?1:c?d?1:2:2:2,a?1:b?c?1:d?1:2:2);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
f(a?b?1:c?!d+1:2:2,a?1:b?c?1:!d+1:2);
```

## prints {"mode":"copy"}: code

```
f(a?b?1:c?d?1:2:2:2,a?1:b?c?1:d?1:2:2)
```
