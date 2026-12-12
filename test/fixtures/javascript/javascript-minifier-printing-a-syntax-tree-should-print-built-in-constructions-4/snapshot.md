## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] name[3,8] ([8,9] +/-[9,10] num[10,11] )[11,12] ,[12,13] new[13,16] name[17,22] ([22,23] +/-[23,24] num[24,25] )[25,26] ,[26,27] name[27,32] ([32,33] +/-[33,34] num[34,35] )[35,36] ,[36,37] name[37,42] ([42,43] ...[43,46] [[46,47] num[47,48] ][48,49] ,[49,50] ...[50,53] [[53,54] ][54,55] )[55,56] ,[56,57] name[57,62] ([62,63] ...[63,66] [[66,67] ][67,68] ,[68,69] num[69,70] )[70,71] ,[71,72] name[72,77] ([77,78] ...[78,81] [[81,82] +/-[82,83] num[83,84] ][84,85] )[85,86] ,[86,87] name[87,92] ([92,93] ...[93,96] [[96,97] num[97,98] ][98,99] )[99,100] ,[100,101] name[101,106] ([106,107] ...[107,110] [[110,111] num[111,114] ][114,115] )[115,116] ,[116,117] name[117,122] ([122,123] ...[123,126] [[126,127] num[127,128] ][128,129] ,[129,130] ...[130,133] name[133,134] )[134,135] ,[135,136] name[136,141] ([141,142] ...[142,145] [[145,146] comment[146,154|148,152|146,148]/* num[154,155] ][155,156] )[156,157] ][157,158] end=158
```

## parses: tree

```
Program[0,158] sourceType="module"
  body: ExpressionStatement[0,158]
    expression: AssignmentExpression[0,158] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,158]
        elements[0]: CallExpression[3,12]
          callee: Identifier[3,8] name="Array"
          arguments: UnaryExpression[9,11] prefix operator="-"
            argument: Literal[10,11] value=0 raw="0"
        elements[1]: NewExpression[13,26]
          callee: Identifier[17,22] name="Array"
          arguments: UnaryExpression[23,25] prefix operator="-"
            argument: Literal[24,25] value=0 raw="0"
        elements[2]: CallExpression[27,36]
          callee: Identifier[27,32] name="Array"
          arguments: UnaryExpression[33,35] prefix operator="-"
            argument: Literal[34,35] value=1 raw="1"
        elements[3]: CallExpression[37,56]
          callee: Identifier[37,42] name="Array"
          arguments[0]: SpreadElement[43,49]
            argument: ArrayExpression[46,49]
              elements: Literal[47,48] value=3 raw="3"
          arguments[1]: SpreadElement[50,55]
            argument: ArrayExpression[53,55]
        elements[4]: CallExpression[57,71]
          callee: Identifier[57,62] name="Array"
          arguments[0]: SpreadElement[63,68]
            argument: ArrayExpression[66,68]
          arguments[1]: Literal[69,70] value=2 raw="2"
        elements[5]: CallExpression[72,86]
          callee: Identifier[72,77] name="Array"
          arguments: SpreadElement[78,85]
            argument: ArrayExpression[81,85]
              elements: UnaryExpression[82,84] prefix operator="-"
                argument: Literal[83,84] value=0 raw="0"
        elements[6]: CallExpression[87,100]
          callee: Identifier[87,92] name="Array"
          arguments: SpreadElement[93,99]
            argument: ArrayExpression[96,99]
              elements: Literal[97,98] value=6 raw="6"
        elements[7]: CallExpression[101,116]
          callee: Identifier[101,106] name="Array"
          arguments: SpreadElement[107,115]
            argument: ArrayExpression[110,115]
              elements: Literal[111,114] value=1.5 raw="1.5"
        elements[8]: CallExpression[117,135]
          callee: Identifier[117,122] name="Array"
          arguments[0]: SpreadElement[123,129]
            argument: ArrayExpression[126,129]
              elements: Literal[127,128] value=3 raw="3"
          arguments[1]: SpreadElement[130,134]
            argument: Identifier[133,134] name="a"
        elements[9]: CallExpression[136,157]
          callee: Identifier[136,141] name="Array"
          arguments: SpreadElement[142,156]
            argument: ArrayExpression[145,156]
              elements: Literal[154,155] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
x =
  [
    Array(-0),
    new Array(-0),
    Array(-1),
    Array(...[3], ...[]),
    Array(...[], 2),
    Array(...[-0]),
    Array(...[6]),
    Array(...[1.5]),
    Array(...[3], ...a),
    Array(...[3])
  ];
```

## prints {"mode":"minify"}: code

```
x=[Array(-0),new Array(-0),Array(-1),Array(...[3],...[]),Array(...[],2),Array(...[-0]),Array(...[6]),Array(...[1.5]),Array(...[3],...a),Array(...[3])];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[[],[],Array(-1),[,,,],[,,],[],Array(6),Array(1.5),Array(3,...a),Array(...[/*! c */3])];
```

## prints {"mode":"copy"}: code

```
x=[Array(-0),new Array(-0),Array(-1),Array(...[3],...[]),Array(...[],2),Array(...[-0]),Array(...[6]),Array(...[1.5]),Array(...[3],...a),Array(...[/*! c */3])]
```
