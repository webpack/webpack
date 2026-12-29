## blanks: code

```
x      < 1;
x       < 1;
x       < 1;
x        < 1;
x       < 1;
x       < 1;
x        < 1;
x           < 1;
x            < 1;
x          < 1;
x          < 1;
x         < 1;
x           < 1;
x           < 1;
x           < 1;
x           < 1;
x         < 1;
x         < 1;
x              < 1;
x                  < 1;
x            < 1;
x         < 1;
x                  < 1;
x        << 1;

```

## tokenizes: tokens

```
name[0,1] </>/<=/>=[7,8] num[9,10] ;[10,11] name[12,13] </>/<=/>=[20,21] num[22,23] ;[23,24] name[25,26] </>/<=/>=[33,34] num[35,36] ;[36,37] name[38,39] </>/<=/>=[47,48] num[49,50] ;[50,51] name[52,53] </>/<=/>=[60,61] num[62,63] ;[63,64] name[65,66] </>/<=/>=[73,74] num[75,76] ;[76,77] name[78,79] </>/<=/>=[87,88] num[89,90] ;[90,91] name[92,93] </>/<=/>=[104,105] num[106,107] ;[107,108] name[109,110] </>/<=/>=[122,123] num[124,125] ;[125,126] name[127,128] </>/<=/>=[138,139] num[140,141] ;[141,142] name[143,144] </>/<=/>=[154,155] num[156,157] ;[157,158] name[159,160] </>/<=/>=[169,170] num[171,172] ;[172,173] name[174,175] </>/<=/>=[186,187] num[188,189] ;[189,190] name[191,192] </>/<=/>=[203,204] num[205,206] ;[206,207] name[208,209] </>/<=/>=[220,221] num[222,223] ;[223,224] name[225,226] </>/<=/>=[237,238] num[239,240] ;[240,241] name[242,243] </>/<=/>=[252,253] num[254,255] ;[255,256] name[257,258] </>/<=/>=[267,268] num[269,270] ;[270,271] name[272,273] </>/<=/>=[287,288] num[289,290] ;[290,291] name[292,293] </>/<=/>=[311,312] num[313,314] ;[314,315] name[316,317] </>/<=/>=[329,330] num[331,332] ;[332,333] name[334,335] </>/<=/>=[344,345] num[346,347] ;[347,348] name[349,350] </>/<=/>=[368,369] num[370,371] ;[371,372] name[373,374] <</>>/>>>[382,384] num[385,386] ;[386,387] end=388
```

## parses: tree

```
Program[0,388] sourceType="module"
  body[0]: ExpressionStatement[0,11]
    expression: BinaryExpression[0,10] operator="<"
      left: Identifier[0,1] name="x"
      right: Literal[9,10] value=1 raw="1"
  body[1]: ExpressionStatement[12,24]
    expression: BinaryExpression[12,23] operator="<"
      left: Identifier[12,13] name="x"
      right: Literal[22,23] value=1 raw="1"
  body[2]: ExpressionStatement[25,37]
    expression: BinaryExpression[25,36] operator="<"
      left: Identifier[25,26] name="x"
      right: Literal[35,36] value=1 raw="1"
  body[3]: ExpressionStatement[38,51]
    expression: BinaryExpression[38,50] operator="<"
      left: Identifier[38,39] name="x"
      right: Literal[49,50] value=1 raw="1"
  body[4]: ExpressionStatement[52,64]
    expression: BinaryExpression[52,63] operator="<"
      left: Identifier[52,53] name="x"
      right: Literal[62,63] value=1 raw="1"
  body[5]: ExpressionStatement[65,77]
    expression: BinaryExpression[65,76] operator="<"
      left: Identifier[65,66] name="x"
      right: Literal[75,76] value=1 raw="1"
  body[6]: ExpressionStatement[78,91]
    expression: BinaryExpression[78,90] operator="<"
      left: Identifier[78,79] name="x"
      right: Literal[89,90] value=1 raw="1"
  body[7]: ExpressionStatement[92,108]
    expression: BinaryExpression[92,107] operator="<"
      left: Identifier[92,93] name="x"
      right: Literal[106,107] value=1 raw="1"
  body[8]: ExpressionStatement[109,126]
    expression: BinaryExpression[109,125] operator="<"
      left: Identifier[109,110] name="x"
      right: Literal[124,125] value=1 raw="1"
  body[9]: ExpressionStatement[127,142]
    expression: BinaryExpression[127,141] operator="<"
      left: Identifier[127,128] name="x"
      right: Literal[140,141] value=1 raw="1"
  body[10]: ExpressionStatement[143,158]
    expression: BinaryExpression[143,157] operator="<"
      left: Identifier[143,144] name="x"
      right: Literal[156,157] value=1 raw="1"
  body[11]: ExpressionStatement[159,173]
    expression: BinaryExpression[159,172] operator="<"
      left: Identifier[159,160] name="x"
      right: Literal[171,172] value=1 raw="1"
  body[12]: ExpressionStatement[174,190]
    expression: BinaryExpression[174,189] operator="<"
      left: Identifier[174,175] name="x"
      right: Literal[188,189] value=1 raw="1"
  body[13]: ExpressionStatement[191,207]
    expression: BinaryExpression[191,206] operator="<"
      left: Identifier[191,192] name="x"
      right: Literal[205,206] value=1 raw="1"
  body[14]: ExpressionStatement[208,224]
    expression: BinaryExpression[208,223] operator="<"
      left: Identifier[208,209] name="x"
      right: Literal[222,223] value=1 raw="1"
  body[15]: ExpressionStatement[225,241]
    expression: BinaryExpression[225,240] operator="<"
      left: Identifier[225,226] name="x"
      right: Literal[239,240] value=1 raw="1"
  body[16]: ExpressionStatement[242,256]
    expression: BinaryExpression[242,255] operator="<"
      left: Identifier[242,243] name="x"
      right: Literal[254,255] value=1 raw="1"
  body[17]: ExpressionStatement[257,271]
    expression: BinaryExpression[257,270] operator="<"
      left: Identifier[257,258] name="x"
      right: Literal[269,270] value=1 raw="1"
  body[18]: ExpressionStatement[272,291]
    expression: BinaryExpression[272,290] operator="<"
      left: Identifier[272,273] name="x"
      right: Literal[289,290] value=1 raw="1"
  body[19]: ExpressionStatement[292,315]
    expression: BinaryExpression[292,314] operator="<"
      left: Identifier[292,293] name="x"
      right: Literal[313,314] value=1 raw="1"
  body[20]: ExpressionStatement[316,333]
    expression: BinaryExpression[316,332] operator="<"
      left: Identifier[316,317] name="x"
      right: Literal[331,332] value=1 raw="1"
  body[21]: ExpressionStatement[334,348]
    expression: BinaryExpression[334,347] operator="<"
      left: Identifier[334,335] name="x"
      right: Literal[346,347] value=1 raw="1"
  body[22]: ExpressionStatement[349,372]
    expression: BinaryExpression[349,371] operator="<"
      left: Identifier[349,350] name="x"
      right: Literal[370,371] value=1 raw="1"
  body[23]: ExpressionStatement[373,387]
    expression: BinaryExpression[373,386] operator="<<"
      left: Identifier[373,374] name="x"
      right: Literal[385,386] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x << 1;
```

## prints {"mode":"minify"}: code

```
x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<<1;
```

## prints {"mode":"copy"}: code

```
x      < 1;
x       < 1;
x       < 1;
x        < 1;
x       < 1;
x       < 1;
x        < 1;
x           < 1;
x            < 1;
x          < 1;
x          < 1;
x         < 1;
x           < 1;
x           < 1;
x           < 1;
x           < 1;
x         < 1;
x         < 1;
x              < 1;
x                  < 1;
x            < 1;
x         < 1;
x                  < 1;
x        << 1;

```
