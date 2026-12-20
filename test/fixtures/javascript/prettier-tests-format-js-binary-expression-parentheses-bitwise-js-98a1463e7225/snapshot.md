## tokenizes: tokens

```
comment[0,52|2,52|0,2]// num[53,54] <</>>/>>>[55,57] name[58,61] %[62,63] num[64,65] ;[65,66] num[67,68] <</>>/>>>[69,71] name[72,75] +/-[76,77] num[78,79] ;[79,80] num[81,82] |[83,84] name[85,88] %[89,90] num[91,92] ;[92,93] num[94,95] &[96,97] name[98,101] %[102,103] num[104,105] ;[105,106] num[107,108] ^[109,110] name[111,114] %[115,116] num[117,118] ;[118,119] num[120,121] <</>>/>>>[122,125] name[126,129] %[130,131] num[132,133] ;[133,134] ([135,136] name[136,137] +/-[138,139] name[140,141] )[141,142] %[143,144] name[145,146] ;[146,147] name[148,149] %[150,151] ([152,153] name[153,154] +/-[155,156] name[157,158] )[158,159] ;[159,160] num[161,162] <</>>/>>>[163,165] name[166,169] *[170,171] num[172,173] ;[173,174] num[175,176] <</>>/>>>[177,179] name[180,183] /[184,185] num[186,187] ;[187,188] num[189,190] <</>>/>>>[191,193] name[194,197] +/-[198,199] num[200,201] ;[201,202] num[203,204] <</>>/>>>[205,207] name[208,211] +/-[212,213] num[214,215] ;[215,216] end=217
```

## parses: tree

```
Program[0,217] sourceType="module"
  body[0]: ExpressionStatement[53,66]
    expression: BinaryExpression[53,65] operator="<<"
      left: Literal[53,54] value=1 raw="1"
      right: BinaryExpression[58,65] operator="%"
        left: Identifier[58,61] name="bit"
        right: Literal[64,65] value=8 raw="8"
  body[1]: ExpressionStatement[67,80]
    expression: BinaryExpression[67,79] operator=">>"
      left: Literal[67,68] value=1 raw="1"
      right: BinaryExpression[72,79] operator="-"
        left: Identifier[72,75] name="bit"
        right: Literal[78,79] value=8 raw="8"
  body[2]: ExpressionStatement[81,93]
    expression: BinaryExpression[81,92] operator="|"
      left: Literal[81,82] value=1 raw="1"
      right: BinaryExpression[85,92] operator="%"
        left: Identifier[85,88] name="bit"
        right: Literal[91,92] value=8 raw="8"
  body[3]: ExpressionStatement[94,106]
    expression: BinaryExpression[94,105] operator="&"
      left: Literal[94,95] value=1 raw="1"
      right: BinaryExpression[98,105] operator="%"
        left: Identifier[98,101] name="bit"
        right: Literal[104,105] value=8 raw="8"
  body[4]: ExpressionStatement[107,119]
    expression: BinaryExpression[107,118] operator="^"
      left: Literal[107,108] value=1 raw="1"
      right: BinaryExpression[111,118] operator="%"
        left: Identifier[111,114] name="bit"
        right: Literal[117,118] value=8 raw="8"
  body[5]: ExpressionStatement[120,134]
    expression: BinaryExpression[120,133] operator=">>>"
      left: Literal[120,121] value=1 raw="1"
      right: BinaryExpression[126,133] operator="%"
        left: Identifier[126,129] name="bit"
        right: Literal[132,133] value=8 raw="8"
  body[6]: ExpressionStatement[135,147]
    expression: BinaryExpression[135,146] operator="%"
      left: BinaryExpression[136,141] operator="+"
        left: Identifier[136,137] name="a"
        right: Identifier[140,141] name="b"
      right: Identifier[145,146] name="c"
  body[7]: ExpressionStatement[148,160]
    expression: BinaryExpression[148,159] operator="%"
      left: Identifier[148,149] name="a"
      right: BinaryExpression[153,158] operator="+"
        left: Identifier[153,154] name="b"
        right: Identifier[157,158] name="c"
  body[8]: ExpressionStatement[161,174]
    expression: BinaryExpression[161,173] operator="<<"
      left: Literal[161,162] value=1 raw="1"
      right: BinaryExpression[166,173] operator="*"
        left: Identifier[166,169] name="bit"
        right: Literal[172,173] value=8 raw="8"
  body[9]: ExpressionStatement[175,188]
    expression: BinaryExpression[175,187] operator=">>"
      left: Literal[175,176] value=1 raw="1"
      right: BinaryExpression[180,187] operator="/"
        left: Identifier[180,183] name="bit"
        right: Literal[186,187] value=8 raw="8"
  body[10]: ExpressionStatement[189,202]
    expression: BinaryExpression[189,201] operator="<<"
      left: Literal[189,190] value=1 raw="1"
      right: BinaryExpression[194,201] operator="+"
        left: Identifier[194,197] name="bit"
        right: Literal[200,201] value=8 raw="8"
  body[11]: ExpressionStatement[203,216]
    expression: BinaryExpression[203,215] operator=">>"
      left: Literal[203,204] value=1 raw="1"
      right: BinaryExpression[208,215] operator="-"
        left: Identifier[208,211] name="bit"
        right: Literal[214,215] value=8 raw="8"
```

## prints {"mode":"beautify"}: code

```
1 << bit % 8;
1 >> bit - 8;
1 | bit % 8;
1 & bit % 8;
1 ^ bit % 8;
1 >>> bit % 8;
(a + b) % c;
a % (b + c);
1 << bit * 8;
1 >> bit / 8;
1 << bit + 8;
1 >> bit - 8;
```

## prints {"mode":"minify"}: code

```
1<<bit%8;1>>bit-8;1|bit%8;1&bit%8;1^bit%8;1>>>bit%8;(a+b)%c;a%(b+c);1<<bit*8;1>>bit/8;1<<bit+8;1>>bit-8;
```

## prints {"mode":"copy"}: code

```
// https://github.com/prettier/prettier/issues/18145
1 << bit % 8;
1 >> bit - 8;
1 | bit % 8;
1 & bit % 8;
1 ^ bit % 8;
1 >>> bit % 8;
(a + b) % c;
a % (b + c);
1 << bit * 8;
1 >> bit / 8;
1 << bit + 8;
1 >> bit - 8;

```
