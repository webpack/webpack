## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] name[3,8] ([8,9] num[9,10] )[10,11] ,[11,12] name[12,17] ([17,18] num[18,21] )[21,22] ,[22,23] name[23,28] ([28,29] +/-[29,30] num[30,31] )[31,32] ,[32,33] name[33,38] ([38,39] name[39,40] )[40,41] ,[41,42] name[42,47] ([47,48] ...[48,51] name[51,52] )[52,53] ,[53,54] name[54,59] ([59,60] ...[60,63] name[63,64] ,[64,65] name[65,66] )[66,67] ,[67,68] name[68,73] ([73,74] num[74,75] ,[75,76] ...[76,79] [[79,80] ][80,81] )[81,82] ,[82,83] name[83,88] ?.[88,90] ([90,91] num[91,92] ,[92,93] num[93,94] )[94,95] ,[95,96] name[96,101] ([101,102] name[102,107] ?.[107,109] ([109,110] name[110,111] )[111,112] )[112,113] ,[113,114] new[114,117] ([117,118] name[118,123] ([123,124] num[124,125] ,[125,126] num[126,127] )[127,128] )[128,129] ][129,130] end=130
```

## parses: tree

```
Program[0,130] sourceType="module"
  body: ExpressionStatement[0,130]
    expression: AssignmentExpression[0,130] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,130]
        elements[0]: CallExpression[3,11]
          callee: Identifier[3,8] name="Array"
          arguments: Literal[9,10] value=6 raw="6"
        elements[1]: CallExpression[12,22]
          callee: Identifier[12,17] name="Array"
          arguments: Literal[18,21] value=1.5 raw="1.5"
        elements[2]: CallExpression[23,32]
          callee: Identifier[23,28] name="Array"
          arguments: UnaryExpression[29,31] prefix operator="-"
            argument: Literal[30,31] value=1 raw="1"
        elements[3]: CallExpression[33,41]
          callee: Identifier[33,38] name="Array"
          arguments: Identifier[39,40] name="a"
        elements[4]: CallExpression[42,53]
          callee: Identifier[42,47] name="Array"
          arguments: SpreadElement[48,52]
            argument: Identifier[51,52] name="a"
        elements[5]: CallExpression[54,67]
          callee: Identifier[54,59] name="Array"
          arguments[0]: SpreadElement[60,64]
            argument: Identifier[63,64] name="a"
          arguments[1]: Identifier[65,66] name="b"
        elements[6]: CallExpression[68,82]
          callee: Identifier[68,73] name="Array"
          arguments[0]: Literal[74,75] value=3 raw="3"
          arguments[1]: SpreadElement[76,81]
            argument: ArrayExpression[79,81]
        elements[7]: ChainExpression[83,95]
          expression: CallExpression[83,95] optional
            callee: Identifier[83,88] name="Array"
            arguments[0]: Literal[91,92] value=1 raw="1"
            arguments[1]: Literal[93,94] value=2 raw="2"
        elements[8]: CallExpression[96,113]
          callee: Identifier[96,101] name="Array"
          arguments: ChainExpression[102,112]
            expression: CallExpression[102,112] optional
              callee: Identifier[102,107] name="Array"
              arguments: Identifier[110,111] name="a"
        elements[9]: NewExpression[114,129]
          callee: CallExpression[118,128]
            callee: Identifier[118,123] name="Array"
            arguments[0]: Literal[124,125] value=1 raw="1"
            arguments[1]: Literal[126,127] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
x =
  [
    Array(6),
    Array(1.5),
    Array(-1),
    Array(a),
    Array(...a),
    Array(...a, b),
    Array(3, ...[]),
    Array?.(1, 2),
    Array(Array?.(a)),
    new (Array(1, 2))
  ];
```

## prints {"mode":"minify"}: code

```
x=[Array(6),Array(1.5),Array(-1),Array(a),Array(...a),Array(...a,b),Array(3,...[]),Array?.(1,2),Array(Array?.(a)),new(Array(1,2))];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[Array(6),Array(1.5),Array(-1),Array(a),Array(...a),Array(...a,b),[,,,],Array?.(1,2),Array(Array?.(a)),new[1,2]];
```

## prints {"mode":"copy"}: code

```
x=[Array(6),Array(1.5),Array(-1),Array(a),Array(...a),Array(...a,b),Array(3,...[]),Array?.(1,2),Array(Array?.(a)),new(Array(1,2))]
```
