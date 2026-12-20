## tokenizes: tokens

```
name[0,1] =[2,3] [[4,5] [[8,9] num[9,10] ,[10,11] num[11,12] ][12,13] ,[13,14] [[17,18] num[18,19] ,[19,20] num[20,21] ][21,22] ,[22,23] ][24,25] name[27,28] =[29,30] [[31,32] {[35,36] name[36,37] ,[37,38] name[39,40] }[40,41] ,[41,42] {[45,46] name[46,47] ,[47,48] name[49,50] }[50,51] ,[51,52] ][53,54] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body[0]: ExpressionStatement[0,25]
    expression: AssignmentExpression[0,25] operator="="
      left: Identifier[0,1] name="a"
      right: ArrayExpression[4,25]
        elements[0]: ArrayExpression[8,13]
          elements[0]: Literal[9,10] value=1 raw="1"
          elements[1]: Literal[11,12] value=2 raw="2"
        elements[1]: ArrayExpression[17,22]
          elements[0]: Literal[18,19] value=1 raw="1"
          elements[1]: Literal[20,21] value=2 raw="2"
  body[1]: ExpressionStatement[27,54]
    expression: AssignmentExpression[27,54] operator="="
      left: Identifier[27,28] name="a"
      right: ArrayExpression[31,54]
        elements[0]: ObjectExpression[35,41]
          properties[0]: Property[36,37] shorthand kind="init"
            key: Identifier[36,37] name="a"
            value: Identifier[36,37] name="a"
          properties[1]: Property[39,40] shorthand kind="init"
            key: Identifier[39,40] name="b"
            value: Identifier[39,40] name="b"
        elements[1]: ObjectExpression[45,51]
          properties[0]: Property[46,47] shorthand kind="init"
            key: Identifier[46,47] name="a"
            value: Identifier[46,47] name="a"
          properties[1]: Property[49,50] shorthand kind="init"
            key: Identifier[49,50] name="b"
            value: Identifier[49,50] name="b"
```

## prints {"mode":"beautify"}: code

```
a = [[1, 2], [1, 2]];

a = [{ a: a, b: b }, { a: a, b: b }];
```

## prints {"mode":"minify"}: code

```
a=[[1,2],[1,2]];a=[{a:a,b:b},{a:a,b:b}];
```

## prints {"mode":"copy"}: code

```
a = [
  [1,2],
  [1,2],
]

a = [
  {a, b},
  {a, b},
]

```
