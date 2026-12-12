## tokenizes: tokens

```
name[0,1] =[2,3] [[4,5] num[6,7] /[8,9] num[10,11] ,[11,12] +/-[13,14] num[14,15] /[16,17] num[18,19] ,[19,20] name[21,22] /[23,24] ([25,26] num[26,27] /[28,29] num[30,31] )[31,32] ,[32,33] {[34,35] [[35,36] num[36,37] /[38,39] num[40,41] ][41,42] :[42,43] num[44,45] }[45,46] ,[46,47] num[48,49] /[50,51] num[52,53] ,[53,54] name[55,58] ,[58,59] num[60,61] /[62,63] num[64,65] ][66,67] ;[67,68] end=68
```

## parses: tree

```
Program[0,68] sourceType="module"
  body: ExpressionStatement[0,68]
    expression: AssignmentExpression[0,67] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[4,67]
        elements[0]: BinaryExpression[6,11] operator="/"
          left: Literal[6,7] value=1 raw="1"
          right: Literal[10,11] value=0 raw="0"
        elements[1]: BinaryExpression[13,19] operator="/"
          left: UnaryExpression[13,15] prefix operator="-"
            argument: Literal[14,15] value=1 raw="1"
          right: Literal[18,19] value=0 raw="0"
        elements[2]: BinaryExpression[21,32] operator="/"
          left: Identifier[21,22] name="a"
          right: BinaryExpression[26,31] operator="/"
            left: Literal[26,27] value=1 raw="1"
            right: Literal[30,31] value=0 raw="0"
        elements[3]: ObjectExpression[34,46]
          properties: Property[35,45] computed kind="init"
            key: BinaryExpression[36,41] operator="/"
              left: Literal[36,37] value=1 raw="1"
              right: Literal[40,41] value=0 raw="0"
            value: Literal[44,45] value=1 raw="1"
        elements[4]: BinaryExpression[48,53] operator="/"
          left: Literal[48,49] value=1 raw="1"
          right: Literal[52,53] value=0 raw="0"
        elements[5]: Identifier[55,58] name="NaN"
        elements[6]: BinaryExpression[60,65] operator="/"
          left: Literal[60,61] value=1 raw="1"
          right: Literal[64,65] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
x = [1 / 0, -1 / 0, a / (1 / 0), { [1 / 0]: 1 }, 1 / 0, NaN, 1 / 0];
```

## prints {"mode":"minify"}: code

```
x=[1/0,-1/0,a/(1/0),{[1/0]:1},1/0,NaN,1/0];
```

## prints {"mode":"copy"}: code

```
x = [ 1 / 0, -1 / 0, a / (1 / 0), {[1 / 0]: 1}, 1 / 0, NaN, 1 / 0 ];
```
