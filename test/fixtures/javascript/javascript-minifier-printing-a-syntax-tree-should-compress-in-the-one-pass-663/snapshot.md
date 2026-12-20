## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] name[3,7] .[7,8] name[8,11] ([11,12] num[12,13] /[13,14] num[14,15] +/-[15,16] num[16,17] ,[17,18] num[18,19] ,[19,20] num[20,21] )[21,22] ,[22,23] name[23,27] .[27,28] name[28,32] ([32,33] num[33,35]=0.5 )[35,36] ,[36,37] name[37,41] .[41,42] name[42,45] ([45,46] num[46,47] ,[47,48] num[48,49] )[49,50] .[50,51] name[51,52] ][52,53] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body: ExpressionStatement[0,53]
    expression: AssignmentExpression[0,53] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,53]
        elements[0]: CallExpression[3,22]
          callee: MemberExpression[3,11]
            object: Identifier[3,7] name="Math"
            property: Identifier[8,11] name="min"
          arguments[0]: BinaryExpression[12,17] operator="-"
            left: BinaryExpression[12,15] operator="/"
              left: Literal[12,13] value=1 raw="1"
              right: Literal[14,15] value=3 raw="3"
            right: Literal[16,17] value=1 raw="1"
          arguments[1]: Literal[18,19] value=0 raw="0"
          arguments[2]: Literal[20,21] value=0 raw="0"
        elements[1]: CallExpression[23,36]
          callee: MemberExpression[23,32]
            object: Identifier[23,27] name="Math"
            property: Identifier[28,32] name="sqrt"
          arguments: Literal[33,35] value=0.5 raw=".5"
        elements[2]: MemberExpression[37,52]
          object: CallExpression[37,50]
            callee: MemberExpression[37,45]
              object: Identifier[37,41] name="Math"
              property: Identifier[42,45] name="max"
            arguments[0]: Literal[46,47] value=1 raw="1"
            arguments[1]: Literal[48,49] value=2 raw="2"
          property: Identifier[51,52] name="x"
```

## prints {"mode":"beautify"}: code

```
x = [Math.min(1 / 3 - 1, 0, 0), Math.sqrt(.5), Math.max(1, 2).x];
```

## prints {"mode":"minify"}: code

```
x=[Math.min(1/3-1,0,0),Math.sqrt(.5),Math.max(1,2).x];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[-.6666666666666667,Math.sqrt(.5),2..x];
```

## prints {"mode":"copy"}: code

```
x=[Math.min(1/3-1,0,0),Math.sqrt(.5),Math.max(1,2).x]
```
