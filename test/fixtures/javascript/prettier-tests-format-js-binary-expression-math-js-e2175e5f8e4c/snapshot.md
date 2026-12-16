## tokenizes: tokens

```
name[0,1] +/-[2,3] name[4,5] /[6,7] name[8,9] ;[9,10] name[11,12] /[13,14] name[15,16] +/-[17,18] name[19,20] ;[20,21] name[23,24] *[25,26] name[27,28] %[29,30] name[31,32] ;[32,33] name[34,35] /[36,37] name[38,39] %[40,41] name[42,43] ;[43,44] name[45,46] %[47,48] name[49,50] *[51,52] name[53,54] ;[54,55] name[56,57] %[58,59] name[60,61] /[62,63] name[64,65] ;[65,66] name[68,69] %[70,71] name[72,73] %[74,75] name[76,77] ;[77,78] name[80,81] <</>>/>>>[82,84] name[85,86] <</>>/>>>[87,89] name[90,91] ;[91,92] name[93,94] <</>>/>>>[95,98] name[99,100] <</>>/>>>[101,103] name[104,105] ;[105,106] name[107,108] <</>>/>>>[109,112] name[113,114] <</>>/>>>[115,118] name[119,120] ;[120,121] name[122,123] +/-[124,125] name[126,127] <</>>/>>>[128,130] name[131,132] ;[132,133] name[135,136] |[137,138] name[139,140] &[141,142] name[143,144] ;[144,145] name[146,147] &[148,149] name[150,151] |[152,153] name[154,155] ;[155,156] name[157,158] ^[159,160] name[161,162] ^[163,164] name[165,166] ;[166,167] name[168,169] &[170,171] name[172,173] &[174,175] name[176,177] ;[177,178] name[179,180] |[181,182] name[183,184] |[185,186] name[187,188] ;[188,189] name[190,191] &[192,193] name[194,195] <</>>/>>>[196,198] name[199,200] ;[200,201] name[202,203] <</>>/>>>[204,206] name[207,208] |[209,210] name[211,212] ;[212,213] end=214
```

## parses: tree

```
Program[0,214] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: BinaryExpression[0,9] operator="+"
      left: Identifier[0,1] name="x"
      right: BinaryExpression[4,9] operator="/"
        left: Identifier[4,5] name="y"
        right: Identifier[8,9] name="z"
  body[1]: ExpressionStatement[11,21]
    expression: BinaryExpression[11,20] operator="+"
      left: BinaryExpression[11,16] operator="/"
        left: Identifier[11,12] name="x"
        right: Identifier[15,16] name="y"
      right: Identifier[19,20] name="z"
  body[2]: ExpressionStatement[23,33]
    expression: BinaryExpression[23,32] operator="%"
      left: BinaryExpression[23,28] operator="*"
        left: Identifier[23,24] name="x"
        right: Identifier[27,28] name="y"
      right: Identifier[31,32] name="z"
  body[3]: ExpressionStatement[34,44]
    expression: BinaryExpression[34,43] operator="%"
      left: BinaryExpression[34,39] operator="/"
        left: Identifier[34,35] name="x"
        right: Identifier[38,39] name="y"
      right: Identifier[42,43] name="z"
  body[4]: ExpressionStatement[45,55]
    expression: BinaryExpression[45,54] operator="*"
      left: BinaryExpression[45,50] operator="%"
        left: Identifier[45,46] name="x"
        right: Identifier[49,50] name="y"
      right: Identifier[53,54] name="z"
  body[5]: ExpressionStatement[56,66]
    expression: BinaryExpression[56,65] operator="/"
      left: BinaryExpression[56,61] operator="%"
        left: Identifier[56,57] name="x"
        right: Identifier[60,61] name="y"
      right: Identifier[64,65] name="z"
  body[6]: ExpressionStatement[68,78]
    expression: BinaryExpression[68,77] operator="%"
      left: BinaryExpression[68,73] operator="%"
        left: Identifier[68,69] name="x"
        right: Identifier[72,73] name="y"
      right: Identifier[76,77] name="z"
  body[7]: ExpressionStatement[80,92]
    expression: BinaryExpression[80,91] operator=">>"
      left: BinaryExpression[80,86] operator="<<"
        left: Identifier[80,81] name="x"
        right: Identifier[85,86] name="y"
      right: Identifier[90,91] name="z"
  body[8]: ExpressionStatement[93,106]
    expression: BinaryExpression[93,105] operator="<<"
      left: BinaryExpression[93,100] operator=">>>"
        left: Identifier[93,94] name="x"
        right: Identifier[99,100] name="y"
      right: Identifier[104,105] name="z"
  body[9]: ExpressionStatement[107,121]
    expression: BinaryExpression[107,120] operator=">>>"
      left: BinaryExpression[107,114] operator=">>>"
        left: Identifier[107,108] name="x"
        right: Identifier[113,114] name="y"
      right: Identifier[119,120] name="z"
  body[10]: ExpressionStatement[122,133]
    expression: BinaryExpression[122,132] operator=">>"
      left: BinaryExpression[122,127] operator="+"
        left: Identifier[122,123] name="x"
        right: Identifier[126,127] name="y"
      right: Identifier[131,132] name="z"
  body[11]: ExpressionStatement[135,145]
    expression: BinaryExpression[135,144] operator="|"
      left: Identifier[135,136] name="x"
      right: BinaryExpression[139,144] operator="&"
        left: Identifier[139,140] name="y"
        right: Identifier[143,144] name="z"
  body[12]: ExpressionStatement[146,156]
    expression: BinaryExpression[146,155] operator="|"
      left: BinaryExpression[146,151] operator="&"
        left: Identifier[146,147] name="x"
        right: Identifier[150,151] name="y"
      right: Identifier[154,155] name="z"
  body[13]: ExpressionStatement[157,167]
    expression: BinaryExpression[157,166] operator="^"
      left: BinaryExpression[157,162] operator="^"
        left: Identifier[157,158] name="x"
        right: Identifier[161,162] name="y"
      right: Identifier[165,166] name="z"
  body[14]: ExpressionStatement[168,178]
    expression: BinaryExpression[168,177] operator="&"
      left: BinaryExpression[168,173] operator="&"
        left: Identifier[168,169] name="x"
        right: Identifier[172,173] name="y"
      right: Identifier[176,177] name="z"
  body[15]: ExpressionStatement[179,189]
    expression: BinaryExpression[179,188] operator="|"
      left: BinaryExpression[179,184] operator="|"
        left: Identifier[179,180] name="x"
        right: Identifier[183,184] name="y"
      right: Identifier[187,188] name="z"
  body[16]: ExpressionStatement[190,201]
    expression: BinaryExpression[190,200] operator="&"
      left: Identifier[190,191] name="x"
      right: BinaryExpression[194,200] operator=">>"
        left: Identifier[194,195] name="y"
        right: Identifier[199,200] name="z"
  body[17]: ExpressionStatement[202,213]
    expression: BinaryExpression[202,212] operator="|"
      left: BinaryExpression[202,208] operator="<<"
        left: Identifier[202,203] name="x"
        right: Identifier[207,208] name="y"
      right: Identifier[211,212] name="z"
```

## prints {"mode":"beautify"}: code

```
x + y / z;
x / y + z;

x * y % z;
x / y % z;
x % y * z;
x % y / z;

x % y % z;

x << y >> z;
x >>> y << z;
x >>> y >>> z;
x + y >> z;

x | y & z;
x & y | z;
x ^ y ^ z;
x & y & z;
x | y | z;
x & y >> z;
x << y | z;
```

## prints {"mode":"minify"}: code

```
x+y/z;x/y+z;x*y%z;x/y%z;x%y*z;x%y/z;x%y%z;x<<y>>z;x>>>y<<z;x>>>y>>>z;x+y>>z;x|y&z;x&y|z;x^y^z;x&y&z;x|y|z;x&y>>z;x<<y|z;
```

## prints {"mode":"copy"}: code

```
x + y / z;
x / y + z;

x * y % z;
x / y % z;
x % y * z;
x % y / z;

x % y % z;

x << y >> z;
x >>> y << z;
x >>> y >>> z;
x + y >> z;

x | y & z;
x & y | z;
x ^ y ^ z;
x & y & z;
x | y | z;
x & y >> z;
x << y | z;

```
