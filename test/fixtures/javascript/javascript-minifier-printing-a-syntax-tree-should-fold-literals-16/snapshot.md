## tokenizes: tokens

```
name[0,3] ([3,4] ([4,5] name[5,6] =[6,7] name[7,8] ==/!=/===/!==[8,11] name[11,12] )[12,13] ?[13,14] !/~[14,15] num[15,16] :[16,17] name[17,18] ,[18,19] ([19,20] name[20,21] ([21,22] )[22,23] ,[23,24] name[24,25] ==/!=/===/!==[25,28] name[28,29] )[29,30] ?[30,31] !/~[31,32] num[32,33] :[33,34] name[34,35] ,[35,36] ([36,37] name[37,38] ?[38,39] name[39,40] ==/!=/===/!==[40,43] name[43,44] :[44,45] name[45,46] ==/!=/===/!==[46,49] name[49,50] )[50,51] ?[51,52] !/~[52,53] num[53,54] :[54,55] name[55,56] ,[56,57] ([57,58] name[58,59] =[59,60] name[60,61] ==/!=/===/!==[61,64] name[64,65] )[65,66] ?[66,67] name[67,68] :[68,69] !/~[69,70] num[70,71] ,[71,72] ([72,73] name[73,74] _=[74,76] name[76,77] ==/!=/===/!==[77,80] name[80,81] )[81,82] ?[82,83] !/~[83,84] num[84,85] :[85,86] name[86,87] )[87,88] end=89
```

## parses: tree

```
Program[0,89] sourceType="module"
  body: ExpressionStatement[0,88]
    expression: CallExpression[0,88]
      callee: Identifier[0,3] name="use"
      arguments[0]: ConditionalExpression[4,18]
        test: AssignmentExpression[5,12] operator="="
          left: Identifier[5,6] name="f"
          right: BinaryExpression[7,12] operator="==="
            left: Identifier[7,8] name="a"
            right: Identifier[11,12] name="b"
        consequent: UnaryExpression[14,16] prefix operator="!"
          argument: Literal[15,16] value=0 raw="0"
        alternate: Identifier[17,18] name="v"
      arguments[1]: ConditionalExpression[19,35]
        test: SequenceExpression[20,29]
          expressions[0]: CallExpression[20,23]
            callee: Identifier[20,21] name="g"
          expressions[1]: BinaryExpression[24,29] operator="==="
            left: Identifier[24,25] name="a"
            right: Identifier[28,29] name="b"
        consequent: UnaryExpression[31,33] prefix operator="!"
          argument: Literal[32,33] value=0 raw="0"
        alternate: Identifier[34,35] name="v"
      arguments[2]: ConditionalExpression[36,56]
        test: ConditionalExpression[37,50]
          test: Identifier[37,38] name="f"
          consequent: BinaryExpression[39,44] operator="==="
            left: Identifier[39,40] name="a"
            right: Identifier[43,44] name="b"
          alternate: BinaryExpression[45,50] operator="==="
            left: Identifier[45,46] name="c"
            right: Identifier[49,50] name="d"
        consequent: UnaryExpression[52,54] prefix operator="!"
          argument: Literal[53,54] value=0 raw="0"
        alternate: Identifier[55,56] name="v"
      arguments[3]: ConditionalExpression[57,71]
        test: AssignmentExpression[58,65] operator="="
          left: Identifier[58,59] name="f"
          right: BinaryExpression[60,65] operator="==="
            left: Identifier[60,61] name="a"
            right: Identifier[64,65] name="b"
        consequent: Identifier[67,68] name="v"
        alternate: UnaryExpression[69,71] prefix operator="!"
          argument: Literal[70,71] value=1 raw="1"
      arguments[4]: ConditionalExpression[72,87]
        test: AssignmentExpression[73,81] operator="+="
          left: Identifier[73,74] name="f"
          right: BinaryExpression[76,81] operator="==="
            left: Identifier[76,77] name="a"
            right: Identifier[80,81] name="b"
        consequent: UnaryExpression[83,85] prefix operator="!"
          argument: Literal[84,85] value=0 raw="0"
        alternate: Identifier[86,87] name="v"
```

## prints {"mode":"beautify"}: code

```
use(
  (f = a === b) ? !0 : v,
  (g(), a === b) ? !0 : v,
  (f ? a === b : c === d) ? !0 : v,
  (f = a === b) ? v : !1,
  (f += a === b) ? !0 : v
);
```

## prints {"mode":"minify"}: code

```
use((f=a===b)?!0:v,(g(),a===b)?!0:v,(f?a===b:c===d)?!0:v,(f=a===b)?v:!1,(f+=a===b)?!0:v);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
use((f=a===b)||v,(g(),a===b)||v,(f?a===b:c===d)||v,(f=a===b)&&v,(f+=a===b)?!0:v);
```

## prints {"mode":"copy"}: code

```
use((f=a===b)?!0:v,(g(),a===b)?!0:v,(f?a===b:c===d)?!0:v,(f=a===b)?v:!1,(f+=a===b)?!0:v)

```
