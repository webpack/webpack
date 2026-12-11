## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] +/-[3,4] [[4,5] ][5,6] ,[6,7] +/-[7,8] [[8,9] num[9,10] ][10,11] ,[11,12] +/-[12,13] [[13,14] num[14,15] ][15,16] ,[16,17] +/-[17,18] regexp[18,21|19,20]=/1/ ,[21,22] +/-[22,23] [[23,24] ,[24,25] num[25,26] ][26,27] ,[27,28] +/-[28,29] [[29,30] name[30,31] ][31,32] ][32,33] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: ExpressionStatement[0,33]
    expression: AssignmentExpression[0,33] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,33]
        elements[0]: UnaryExpression[3,6] prefix operator="+"
          argument: ArrayExpression[4,6]
        elements[1]: UnaryExpression[7,11] prefix operator="+"
          argument: ArrayExpression[8,11]
            elements: Literal[9,10] value=1 raw="1"
        elements[2]: UnaryExpression[12,16] prefix operator="-"
          argument: ArrayExpression[13,16]
            elements: Literal[14,15] value=2 raw="2"
        elements[3]: UnaryExpression[17,21] prefix operator="+"
          argument: Literal[18,21] raw="/1/"
        elements[4]: UnaryExpression[22,27] prefix operator="+"
          argument: ArrayExpression[23,27]
            elements[0]: null
            elements[1]: Literal[25,26] value=1 raw="1"
        elements[5]: UnaryExpression[28,32] prefix operator="+"
          argument: ArrayExpression[29,32]
            elements: Identifier[30,31] name="a"
```

## prints {"mode":"beautify"}: code

```
x = [+[], +[1], -[2], +/1/, +[, 1], +[a]];
```

## prints {"mode":"minify"}: code

```
x=[+[],+[1],-[2],+/1/,+[,1],+[a]];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[0,1,-2,NaN,+[,1],+[a]];
```

## prints {"mode":"copy"}: code

```
x=[+[],+[1],-[2],+/1/,+[,1],+[a]]

```
