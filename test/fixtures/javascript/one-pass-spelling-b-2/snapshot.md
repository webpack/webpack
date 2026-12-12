## tokenizes: tokens

```
name[0,1] =[2,3] [[4,5] num[7,8] |[9,10] name[11,12] |[13,14] num[15,16] |[17,18] num[19,20] ,[20,21] num[23,24] &[25,26] ([27,28] num[28,29] &[30,31] name[32,33] &[34,35] num[36,37] )[37,38] ,[38,39] name[41,42] ^[43,44] num[45,46] ^[47,48] num[49,50] ,[50,51] num[53,54] |[55,56] ([57,58] num[58,59] |[60,61] ([62,63] name[63,64] |[65,66] num[67,68] )[68,69] )[69,70] ,[70,71] num[73,74] |[75,76] name[77,78] ([78,79] )[79,80] |[81,82] name[83,84] ([84,85] )[85,86] |[87,88] num[89,90] ,[90,91] +/-[93,94] num[94,95] &[96,97] name[98,99] &[100,101] +/-[102,103] num[103,104] ,[104,105] num[107,108] |[109,110] name[111,112] |[113,114] name[115,116] |[117,118] num[119,120] ,[120,121] name[123,124] |[125,126] num[127,128] ,[128,129] num[131,132] |[133,134] ([135,136] name[136,137] ,[137,138] name[139,140] )[140,141] |[142,143] num[144,145] ][146,147] ;[147,148] end=149
```

## parses: tree

```
Program[0,149] sourceType="module"
  body: ExpressionStatement[0,148]
    expression: AssignmentExpression[0,147] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[4,147]
        elements[0]: BinaryExpression[7,20] operator="|"
          left: BinaryExpression[7,16] operator="|"
            left: BinaryExpression[7,12] operator="|"
              left: Literal[7,8] value=1 raw="1"
              right: Identifier[11,12] name="a"
            right: Literal[15,16] value=2 raw="2"
          right: Literal[19,20] value=3 raw="3"
        elements[1]: BinaryExpression[23,38] operator="&"
          left: Literal[23,24] value=1 raw="1"
          right: BinaryExpression[28,37] operator="&"
            left: BinaryExpression[28,33] operator="&"
              left: Literal[28,29] value=2 raw="2"
              right: Identifier[32,33] name="a"
            right: Literal[36,37] value=3 raw="3"
        elements[2]: BinaryExpression[41,50] operator="^"
          left: BinaryExpression[41,46] operator="^"
            left: Identifier[41,42] name="a"
            right: Literal[45,46] value=1 raw="1"
          right: Literal[49,50] value=3 raw="3"
        elements[3]: BinaryExpression[53,70] operator="|"
          left: Literal[53,54] value=1 raw="1"
          right: BinaryExpression[58,69] operator="|"
            left: Literal[58,59] value=2 raw="2"
            right: BinaryExpression[63,68] operator="|"
              left: Identifier[63,64] name="a"
              right: Literal[67,68] value=4 raw="4"
        elements[4]: BinaryExpression[73,90] operator="|"
          left: BinaryExpression[73,86] operator="|"
            left: BinaryExpression[73,80] operator="|"
              left: Literal[73,74] value=1 raw="1"
              right: CallExpression[77,80]
                callee: Identifier[77,78] name="b"
            right: CallExpression[83,86]
              callee: Identifier[83,84] name="c"
          right: Literal[89,90] value=8 raw="8"
        elements[5]: BinaryExpression[93,104] operator="&"
          left: BinaryExpression[93,99] operator="&"
            left: UnaryExpression[93,95] prefix operator="-"
              argument: Literal[94,95] value=1 raw="1"
            right: Identifier[98,99] name="a"
          right: UnaryExpression[102,104] prefix operator="-"
            argument: Literal[103,104] value=2 raw="2"
        elements[6]: BinaryExpression[107,120] operator="|"
          left: BinaryExpression[107,116] operator="|"
            left: BinaryExpression[107,112] operator="|"
              left: Literal[107,108] value=1 raw="1"
              right: Identifier[111,112] name="a"
            right: Identifier[115,116] name="b"
          right: Literal[119,120] value=2 raw="2"
        elements[7]: BinaryExpression[123,128] operator="|"
          left: Identifier[123,124] name="a"
          right: Literal[127,128] value=1 raw="1"
        elements[8]: BinaryExpression[131,145] operator="|"
          left: BinaryExpression[131,141] operator="|"
            left: Literal[131,132] value=1 raw="1"
            right: SequenceExpression[136,140]
              expressions[0]: Identifier[136,137] name="a"
              expressions[1]: Identifier[139,140] name="b"
          right: Literal[144,145] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
x =
  [
    1 | a | 2 | 3,
    1 & (2 & a & 3),
    a ^ 1 ^ 3,
    1 | (2 | (a | 4)),
    1 | b() | c() | 8,
    -1 & a & -2,
    1 | a | b | 2,
    a | 1,
    1 | (a, b) | 2
  ];
```

## prints {"mode":"minify"}: code

```
x=[1|a|2|3,1&(2&a&3),a^1^3,1|(2|(a|4)),1|b()|c()|8,-1&a&-2,1|a|b|2,a|1,1|(a,b)|2];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[a|3,a&0,a^2,a|7,1|b()|c()|8,a&-2,1|a|b|2,a|1,(a,b)|3];
```

## prints {"mode":"copy"}: code

```
x = [
	1 | a | 2 | 3,
	1 & (2 & a & 3),
	a ^ 1 ^ 3,
	1 | (2 | (a | 4)),
	1 | b() | c() | 8,
	-1 & a & -2,
	1 | a | b | 2,
	a | 1,
	1 | (a, b) | 2
];

```
