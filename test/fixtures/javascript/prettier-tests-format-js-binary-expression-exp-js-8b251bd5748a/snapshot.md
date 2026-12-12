## tokenizes: tokens

```
name[0,1] **[2,4] name[5,6] **[7,9] name[10,11] ;[11,12] ([13,14] name[14,15] **[16,18] name[19,20] )[20,21] **[22,24] name[25,26] ;[26,27] name[28,29] .[29,30] name[30,31] **[32,34] name[35,36] ;[36,37] ([38,39] +/-[39,40] name[40,41] )[41,42] **[43,45] name[46,47] ;[47,48] name[49,50] **[51,53] +/-[54,55] name[55,56] ;[56,57] +/-[58,59] ([59,60] name[60,61] **[61,63] name[63,64] )[64,65] ;[65,66] ([67,68] name[68,69] *[70,71] name[72,73] )[73,74] **[75,77] name[78,79] ;[79,80] name[81,82] **[83,85] ([86,87] name[87,88] *[89,90] name[91,92] )[92,93] ;[93,94] ([95,96] name[96,97] %[98,99] name[100,101] )[101,102] **[103,105] name[106,107] ;[107,108] end=109
```

## parses: tree

```
Program[0,109] sourceType="module"
  body[0]: ExpressionStatement[0,12]
    expression: BinaryExpression[0,11] operator="**"
      left: Identifier[0,1] name="a"
      right: BinaryExpression[5,11] operator="**"
        left: Identifier[5,6] name="b"
        right: Identifier[10,11] name="c"
  body[1]: ExpressionStatement[13,27]
    expression: BinaryExpression[13,26] operator="**"
      left: BinaryExpression[14,20] operator="**"
        left: Identifier[14,15] name="a"
        right: Identifier[19,20] name="b"
      right: Identifier[25,26] name="c"
  body[2]: ExpressionStatement[28,37]
    expression: BinaryExpression[28,36] operator="**"
      left: MemberExpression[28,31]
        object: Identifier[28,29] name="a"
        property: Identifier[30,31] name="b"
      right: Identifier[35,36] name="c"
  body[3]: ExpressionStatement[38,48]
    expression: BinaryExpression[38,47] operator="**"
      left: UnaryExpression[39,41] prefix operator="-"
        argument: Identifier[40,41] name="a"
      right: Identifier[46,47] name="b"
  body[4]: ExpressionStatement[49,57]
    expression: BinaryExpression[49,56] operator="**"
      left: Identifier[49,50] name="a"
      right: UnaryExpression[54,56] prefix operator="-"
        argument: Identifier[55,56] name="b"
  body[5]: ExpressionStatement[58,66]
    expression: UnaryExpression[58,65] prefix operator="-"
      argument: BinaryExpression[60,64] operator="**"
        left: Identifier[60,61] name="a"
        right: Identifier[63,64] name="b"
  body[6]: ExpressionStatement[67,80]
    expression: BinaryExpression[67,79] operator="**"
      left: BinaryExpression[68,73] operator="*"
        left: Identifier[68,69] name="a"
        right: Identifier[72,73] name="b"
      right: Identifier[78,79] name="c"
  body[7]: ExpressionStatement[81,94]
    expression: BinaryExpression[81,93] operator="**"
      left: Identifier[81,82] name="a"
      right: BinaryExpression[87,92] operator="*"
        left: Identifier[87,88] name="b"
        right: Identifier[91,92] name="c"
  body[8]: ExpressionStatement[95,108]
    expression: BinaryExpression[95,107] operator="**"
      left: BinaryExpression[96,101] operator="%"
        left: Identifier[96,97] name="a"
        right: Identifier[100,101] name="b"
      right: Identifier[106,107] name="c"
```

## prints {"mode":"beautify"}: code

```
a ** (b ** c);
(a ** b) ** c;
a.b ** c;
(-a) ** b;
a ** -b;
-(a ** b);
(a * b) ** c;
a ** (b * c);
(a % b) ** c;
```

## prints {"mode":"minify"}: code

```
a**(b**c);(a**b)**c;a.b**c;(-a)**b;a**-b;-(a**b);(a*b)**c;a**(b*c);(a%b)**c;
```

## prints {"mode":"copy"}: code

```
a ** b ** c;
(a ** b) ** c;
a.b ** c;
(-a) ** b;
a ** -b;
-(a**b);
(a * b) ** c;
a ** (b * c);
(a % b) ** c;

```
