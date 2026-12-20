## tokenizes: tokens

```
name[0,1] =[2,3] num[4,7]=8 ;[7,8] name[9,10] =[11,12] num[13,15]=8 ;[15,16] name[17,18] =[19,20] num[21,26]=5 ;[26,27] name[28,29] =[30,31] num[32,36]=15 ;[36,37] name[38,39] =[40,41] num[42,46]=255 ;[46,47] name[48,49] =[50,51] num[52,55]=1000 ;[55,56] name[57,58] =[59,60] num[61,63]=0.5 ;[63,64] name[65,66] =[67,68] num[69,71]=5 ;[71,72] name[73,74] =[75,76] num[77,82]=1000 ;[82,83] name[84,85] =[86,87] num[88,94]=0.0005 ;[94,95] name[96,97] =[98,99] num[100,103]=10n ;[103,104] name[105,106] =[107,108] num[109,114]=31n ;[114,115] end=115
```

## parses: tree

```
Program[0,115] sourceType="script"
  body[0]: ExpressionStatement[0,8]
    expression: AssignmentExpression[0,7] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,7] value=8 raw="010"
  body[1]: ExpressionStatement[9,16]
    expression: AssignmentExpression[9,15] operator="="
      left: Identifier[9,10] name="x"
      right: Literal[13,15] value=8 raw="08"
  body[2]: ExpressionStatement[17,27]
    expression: AssignmentExpression[17,26] operator="="
      left: Identifier[17,18] name="x"
      right: Literal[21,26] value=5 raw="0b101"
  body[3]: ExpressionStatement[28,37]
    expression: AssignmentExpression[28,36] operator="="
      left: Identifier[28,29] name="x"
      right: Literal[32,36] value=15 raw="0o17"
  body[4]: ExpressionStatement[38,47]
    expression: AssignmentExpression[38,46] operator="="
      left: Identifier[38,39] name="x"
      right: Literal[42,46] value=255 raw="0xff"
  body[5]: ExpressionStatement[48,56]
    expression: AssignmentExpression[48,55] operator="="
      left: Identifier[48,49] name="x"
      right: Literal[52,55] value=1000 raw="1e3"
  body[6]: ExpressionStatement[57,64]
    expression: AssignmentExpression[57,63] operator="="
      left: Identifier[57,58] name="x"
      right: Literal[61,63] value=0.5 raw=".5"
  body[7]: ExpressionStatement[65,72]
    expression: AssignmentExpression[65,71] operator="="
      left: Identifier[65,66] name="x"
      right: Literal[69,71] value=5 raw="5."
  body[8]: ExpressionStatement[73,83]
    expression: AssignmentExpression[73,82] operator="="
      left: Identifier[73,74] name="x"
      right: Literal[77,82] value=1000 raw="1_000"
  body[9]: ExpressionStatement[84,95]
    expression: AssignmentExpression[84,94] operator="="
      left: Identifier[84,85] name="x"
      right: Literal[88,94] value=0.0005 raw="0.5e-3"
  body[10]: ExpressionStatement[96,104]
    expression: AssignmentExpression[96,103] operator="="
      left: Identifier[96,97] name="x"
      right: Literal[100,103] value=10n raw="10n"
  body[11]: ExpressionStatement[105,115]
    expression: AssignmentExpression[105,114] operator="="
      left: Identifier[105,106] name="x"
      right: Literal[109,114] value=31n raw="0x1fn"
```

## prints {"mode":"beautify"}: code

```
throws: Invalid number (1:4)
```
