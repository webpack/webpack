## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] name[17,18] +/-[19,20] num[21,22] +/-[23,24] num[25,26] ,[26,27] name[32,33] *[34,35] num[36,37] *[38,39] num[40,41] ,[41,42] +/-[47,48] name[48,49] +/-[50,51] num[52,53] +/-[54,55] num[56,57] ,[57,58] num[63,64] +/-[65,66] name[67,68] +/-[69,70] num[71,72] +/-[73,74] num[75,76] ,[76,77] num[82,83] |[84,85] name[86,87] |[88,89] num[90,91] |[92,93] num[94,95] ,[95,96] num[101,102] +/-[103,104] name[105,106] ++/--[106,108] +/-[109,110] num[111,112] +/-[113,114] num[115,116] ,[116,117] num[122,123] +/-[124,125] ([126,127] name[127,128] *[128,129] name[129,130] +/-[131,132] num[133,134] )[134,135] +/-[136,137] num[138,139] ,[139,140] num[145,146] +/-[147,148] ([149,150] num[150,151] +/-[152,153] name[154,155] +/-[156,157] num[158,159] )[159,160] ,[160,161] num[166,167] &[168,169] ([170,171] num[171,172] &[173,174] name[175,176] &[177,178] num[179,180] )[180,181] ,[181,182] num[187,188] +/-[189,190] ([191,192] num[192,193] +/-[194,195] ([196,197] name[197,198] _=[199,201] num[202,203] )[203,204] +/-[205,206] num[207,208] )[208,209] )[210,211] ;[211,212] end=213
```

## parses: tree

```
Program[0,213] sourceType="module"
  body: ExpressionStatement[0,212]
    expression: CallExpression[0,211]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: BinaryExpression[17,26] operator="+"
        left: BinaryExpression[17,22] operator="+"
          left: Identifier[17,18] name="x"
          right: Literal[21,22] value=1 raw="1"
        right: Literal[25,26] value=2 raw="2"
      arguments[1]: BinaryExpression[32,41] operator="*"
        left: BinaryExpression[32,37] operator="*"
          left: Identifier[32,33] name="x"
          right: Literal[36,37] value=1 raw="1"
        right: Literal[40,41] value=2 raw="2"
      arguments[2]: BinaryExpression[47,57] operator="+"
        left: BinaryExpression[47,53] operator="+"
          left: UnaryExpression[47,49] prefix operator="+"
            argument: Identifier[48,49] name="x"
          right: Literal[52,53] value=1 raw="1"
        right: Literal[56,57] value=2 raw="2"
      arguments[3]: BinaryExpression[63,76] operator="+"
        left: BinaryExpression[63,72] operator="+"
          left: BinaryExpression[63,68] operator="+"
            left: Literal[63,64] value=1 raw="1"
            right: Identifier[67,68] name="x"
          right: Literal[71,72] value=2 raw="2"
        right: Literal[75,76] value=3 raw="3"
      arguments[4]: BinaryExpression[82,95] operator="|"
        left: BinaryExpression[82,91] operator="|"
          left: BinaryExpression[82,87] operator="|"
            left: Literal[82,83] value=1 raw="1"
            right: Identifier[86,87] name="x"
          right: Literal[90,91] value=2 raw="2"
        right: Literal[94,95] value=3 raw="3"
      arguments[5]: BinaryExpression[101,116] operator="+"
        left: BinaryExpression[101,112] operator="+"
          left: BinaryExpression[101,108] operator="+"
            left: Literal[101,102] value=1 raw="1"
            right: UpdateExpression[105,108] operator="--"
              argument: Identifier[105,106] name="x"
          right: Literal[111,112] value=2 raw="2"
        right: Literal[115,116] value=3 raw="3"
      arguments[6]: BinaryExpression[122,139] operator="+"
        left: BinaryExpression[122,135] operator="+"
          left: Literal[122,123] value=1 raw="1"
          right: BinaryExpression[127,134] operator="+"
            left: BinaryExpression[127,130] operator="*"
              left: Identifier[127,128] name="x"
              right: Identifier[129,130] name="y"
            right: Literal[133,134] value=2 raw="2"
        right: Literal[138,139] value=3 raw="3"
      arguments[7]: BinaryExpression[145,160] operator="+"
        left: Literal[145,146] value=1 raw="1"
        right: BinaryExpression[150,159] operator="+"
          left: BinaryExpression[150,155] operator="+"
            left: Literal[150,151] value=2 raw="2"
            right: Identifier[154,155] name="x"
          right: Literal[158,159] value=3 raw="3"
      arguments[8]: BinaryExpression[166,181] operator="&"
        left: Literal[166,167] value=1 raw="1"
        right: BinaryExpression[171,180] operator="&"
          left: BinaryExpression[171,176] operator="&"
            left: Literal[171,172] value=2 raw="2"
            right: Identifier[175,176] name="x"
          right: Literal[179,180] value=3 raw="3"
      arguments[9]: BinaryExpression[187,209] operator="+"
        left: Literal[187,188] value=1 raw="1"
        right: BinaryExpression[192,208] operator="+"
          left: BinaryExpression[192,204] operator="+"
            left: Literal[192,193] value=2 raw="2"
            right: AssignmentExpression[197,203] operator="|="
              left: Identifier[197,198] name="x"
              right: Literal[202,203] value=0 raw="0"
          right: Literal[207,208] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
console.log(
  x + 1 + 2,
  x * 1 * 2,
  +x + 1 + 2,
  1 + x + 2 + 3,
  1 | x | 2 | 3,
  1 + x-- + 2 + 3,
  1 + (x * y + 2) + 3,
  1 + (2 + x + 3),
  1 & (2 & x & 3),
  1 + (2 + (x |= 0) + 3)
);
```

## prints {"mode":"minify"}: code

```
console.log(x+1+2,x*1*2,+x+1+2,1+x+2+3,1|x|2|3,1+x--+2+3,1+(x*y+2)+3,1+(2+x+3),1&(2&x&3),1+(2+(x|=0)+3));
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"sourceType":"script","ecma":2020}: code

```
console.log(x+1+2,x*2,+x+1+2,1+x+2+3,x|3,1+x--+2+3,1+(x*y+2)+3,1+(2+x+3),x&0,1+(2+(x|=0)+3));
```

## prints {"mode":"copy"}: code

```
console.log(
    x + 1 + 2,
    x * 1 * 2,
    +x + 1 + 2,
    1 + x + 2 + 3,
    1 | x | 2 | 3,
    1 + x-- + 2 + 3,
    1 + (x*y + 2) + 3,
    1 + (2 + x + 3),
    1 & (2 & x & 3),
    1 + (2 + (x |= 0) + 3)
);

```
