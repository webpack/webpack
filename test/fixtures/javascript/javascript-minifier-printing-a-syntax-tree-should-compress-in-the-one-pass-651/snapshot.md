## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] string[3,6|4,5]="a" .[6,7] name[7,13] ([13,14] num[14,16] )[16,17] ,[17,18] ([18,19] num[19,20] )[20,21] .[21,22] name[22,33] ([33,34] num[34,36] )[36,37] ,[37,38] ([38,39] num[39,42] )[42,43] .[43,44] name[44,55] ([55,56] num[56,57] )[57,58] ,[58,59] ([59,60] num[60,61] )[61,62] .[62,63] name[63,70] ([70,71] num[71,73] )[73,74] ][74,75] end=75
```

## parses: tree

```
Program[0,75] sourceType="module"
  body: ExpressionStatement[0,75]
    expression: AssignmentExpression[0,75] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,75]
        elements[0]: CallExpression[3,17]
          callee: MemberExpression[3,13]
            object: Literal[3,6] value="a" raw="\"a\""
            property: Identifier[7,13] name="repeat"
          arguments: Literal[14,16] value=99 raw="99"
        elements[1]: CallExpression[18,37]
          callee: MemberExpression[18,33]
            object: Literal[19,20] value=1 raw="1"
            property: Identifier[22,33] name="toPrecision"
          arguments: Literal[34,36] value=22 raw="22"
        elements[2]: CallExpression[38,58]
          callee: MemberExpression[38,55]
            object: Literal[39,42] value=1.5 raw="1.5"
            property: Identifier[44,55] name="toPrecision"
          arguments: Literal[56,57] value=2 raw="2"
        elements[3]: CallExpression[59,74]
          callee: MemberExpression[59,70]
            object: Literal[60,61] value=1 raw="1"
            property: Identifier[63,70] name="toFixed"
          arguments: Literal[71,73] value=20 raw="20"
```

## prints {"mode":"beautify"}: code

```
x = ["a".repeat(99), 1..toPrecision(22), 1.5.toPrecision(2), 1..toFixed(20)];
```

## prints {"mode":"minify"}: code

```
x=["a".repeat(99),1..toPrecision(22),1.5.toPrecision(2),1..toFixed(20)];
```

## prints {"mode":"minify","compress":{"toplevel":false,"builtinsEcma":2020},"mangle":{"toplevel":false}}: code

```
x=["a".repeat(99),1..toPrecision(22),"1.5",1..toFixed(20)];
```

## prints {"mode":"copy"}: code

```
x=["a".repeat(99),(1).toPrecision(22),(1.5).toPrecision(2),(1).toFixed(20)]
```
