## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] [[3,4] num[4,5] ,[5,6] ...[6,9] [[9,10] name[10,11] ,[11,12] num[12,13] ][13,14] ][14,15] [[15,16] num[16,17] ][17,18] ,[18,19] [[19,20] ...[20,23] [[23,24] ...[24,27] [[27,28] name[28,29] ,[29,30] num[30,31] ][31,32] ][32,33] ][33,34] [[34,35] num[35,36] ][36,37] ,[37,38] [[38,39] ...[39,42] [[42,43] ...[43,46] [[46,47] name[47,48] ([48,49] )[49,50] ,[50,51] num[51,52] ][52,53] ][53,54] ][54,55] [[55,56] num[56,57] ][57,58] ,[58,59] [[59,60] ...[60,63] [[63,64] num[64,65] ,[65,66] num[66,67] ][67,68] ,[68,69] ...[69,72] name[72,73] ][73,74] [[74,75] num[75,76] ][76,77] ][77,78] end=79
```

## parses: tree

```
Program[0,79] sourceType="module"
  body: ExpressionStatement[0,78]
    expression: AssignmentExpression[0,78] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,78]
        elements[0]: MemberExpression[3,18] computed
          object: ArrayExpression[3,15]
            elements[0]: Literal[4,5] value=1 raw="1"
            elements[1]: SpreadElement[6,14]
              argument: ArrayExpression[9,14]
                elements[0]: Identifier[10,11] name="a"
                elements[1]: Literal[12,13] value=2 raw="2"
          property: Literal[16,17] value=1 raw="1"
        elements[1]: MemberExpression[19,37] computed
          object: ArrayExpression[19,34]
            elements: SpreadElement[20,33]
              argument: ArrayExpression[23,33]
                elements: SpreadElement[24,32]
                  argument: ArrayExpression[27,32]
                    elements[0]: Identifier[28,29] name="f"
                    elements[1]: Literal[30,31] value=2 raw="2"
          property: Literal[35,36] value=0 raw="0"
        elements[2]: MemberExpression[38,58] computed
          object: ArrayExpression[38,55]
            elements: SpreadElement[39,54]
              argument: ArrayExpression[42,54]
                elements: SpreadElement[43,53]
                  argument: ArrayExpression[46,53]
                    elements[0]: CallExpression[47,50]
                      callee: Identifier[47,48] name="g"
                    elements[1]: Literal[51,52] value=2 raw="2"
          property: Literal[56,57] value=1 raw="1"
        elements[3]: MemberExpression[59,77] computed
          object: ArrayExpression[59,74]
            elements[0]: SpreadElement[60,68]
              argument: ArrayExpression[63,68]
                elements[0]: Literal[64,65] value=1 raw="1"
                elements[1]: Literal[66,67] value=2 raw="2"
            elements[1]: SpreadElement[69,73]
              argument: Identifier[72,73] name="b"
          property: Literal[75,76] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
x =
  [
    [1, ...[a, 2]][1],
    [...[...[f, 2]]][0],
    [...[...[g(), 2]]][1],
    [...[1, 2], ...b][0]
  ];
```

## prints {"mode":"minify"}: code

```
x=[[1,...[a,2]][1],[...[...[f,2]]][0],[...[...[g(),2]]][1],[...[1,2],...b][0]];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[a,f,[g(),2][1],[1,2,...b][0]];
```

## prints {"mode":"copy"}: code

```
x=[[1,...[a,2]][1],[...[...[f,2]]][0],[...[...[g(),2]]][1],[...[1,2],...b][0]]

```
