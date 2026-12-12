## tokenizes: tokens

```
([0,1] +/-[1,2] name[2,3] )[3,4] .[4,5] name[5,6] ;[6,7] ([8,9] +/-[9,10] name[10,11] )[11,12] ([12,13] )[13,14] ;[14,15] ([16,17] +/-[17,18] name[18,19] )[19,20] **[21,23] name[24,25] ;[25,26] ([27,28] ++/--[28,30] name[30,31] )[31,32] **[33,35] name[36,37] ;[37,38] ([39,40] name[40,41] ++/--[41,43] )[43,44] **[45,47] name[48,49] ;[49,50] typeof[51,57] ([58,59] name[59,60] **[61,63] name[64,65] )[65,66] ;[66,67] +/-[68,69] +/-[70,71] name[71,72] ;[72,73] +/-[74,75] +/-[76,77] name[77,78] ;[78,79] +/-[80,81] ++/--[82,84] name[84,85] ;[85,86] +/-[87,88] ++/--[89,91] name[91,92] ;[92,93] name[94,95] +/-[96,97] +/-[98,99] name[99,100] ;[100,101] name[102,103] +/-[104,105] +/-[106,107] name[107,108] ;[108,109] name[110,111] </>/<=/>=[112,113] !/~[114,115] ++/--[115,117] name[117,118] ;[118,119] name[120,121] =[122,123] !/~[124,125] ++/--[125,127] name[127,128] ;[128,129] name[130,131] ++/--[131,133] </>/<=/>=[134,135] name[136,137] ;[137,138] name[139,140] ++/--[140,142] <</>>/>>>[143,145] name[146,147] ;[147,148] name[149,150] ++/--[150,152] </>/<=/>=[153,155] name[156,157] ;[157,158] end=158
```

## parses: tree

```
Program[0,158] sourceType="module"
  body[0]: ExpressionStatement[0,7]
    expression: MemberExpression[0,6]
      object: UnaryExpression[1,3] prefix operator="-"
        argument: Identifier[2,3] name="a"
      property: Identifier[5,6] name="b"
  body[1]: ExpressionStatement[8,15]
    expression: CallExpression[8,14]
      callee: UnaryExpression[9,11] prefix operator="-"
        argument: Identifier[10,11] name="a"
  body[2]: ExpressionStatement[16,26]
    expression: BinaryExpression[16,25] operator="**"
      left: UnaryExpression[17,19] prefix operator="-"
        argument: Identifier[18,19] name="a"
      right: Identifier[24,25] name="b"
  body[3]: ExpressionStatement[27,38]
    expression: BinaryExpression[27,37] operator="**"
      left: UpdateExpression[28,31] prefix operator="++"
        argument: Identifier[30,31] name="a"
      right: Identifier[36,37] name="b"
  body[4]: ExpressionStatement[39,50]
    expression: BinaryExpression[39,49] operator="**"
      left: UpdateExpression[40,43] operator="++"
        argument: Identifier[40,41] name="a"
      right: Identifier[48,49] name="b"
  body[5]: ExpressionStatement[51,67]
    expression: UnaryExpression[51,66] prefix operator="typeof"
      argument: BinaryExpression[59,65] operator="**"
        left: Identifier[59,60] name="a"
        right: Identifier[64,65] name="b"
  body[6]: ExpressionStatement[68,73]
    expression: UnaryExpression[68,72] prefix operator="-"
      argument: UnaryExpression[70,72] prefix operator="-"
        argument: Identifier[71,72] name="a"
  body[7]: ExpressionStatement[74,79]
    expression: UnaryExpression[74,78] prefix operator="+"
      argument: UnaryExpression[76,78] prefix operator="+"
        argument: Identifier[77,78] name="a"
  body[8]: ExpressionStatement[80,86]
    expression: UnaryExpression[80,85] prefix operator="-"
      argument: UpdateExpression[82,85] prefix operator="--"
        argument: Identifier[84,85] name="a"
  body[9]: ExpressionStatement[87,93]
    expression: UnaryExpression[87,92] prefix operator="+"
      argument: UpdateExpression[89,92] prefix operator="++"
        argument: Identifier[91,92] name="a"
  body[10]: ExpressionStatement[94,101]
    expression: BinaryExpression[94,100] operator="-"
      left: Identifier[94,95] name="a"
      right: UnaryExpression[98,100] prefix operator="-"
        argument: Identifier[99,100] name="b"
  body[11]: ExpressionStatement[102,109]
    expression: BinaryExpression[102,108] operator="+"
      left: Identifier[102,103] name="a"
      right: UnaryExpression[106,108] prefix operator="+"
        argument: Identifier[107,108] name="b"
  body[12]: ExpressionStatement[110,119]
    expression: BinaryExpression[110,118] operator="<"
      left: Identifier[110,111] name="a"
      right: UnaryExpression[114,118] prefix operator="!"
        argument: UpdateExpression[115,118] prefix operator="--"
          argument: Identifier[117,118] name="b"
  body[13]: ExpressionStatement[120,129]
    expression: AssignmentExpression[120,128] operator="="
      left: Identifier[120,121] name="x"
      right: UnaryExpression[124,128] prefix operator="!"
        argument: UpdateExpression[125,128] prefix operator="--"
          argument: Identifier[127,128] name="a"
  body[14]: ExpressionStatement[130,138]
    expression: BinaryExpression[130,137] operator=">"
      left: UpdateExpression[130,133] operator="--"
        argument: Identifier[130,131] name="a"
      right: Identifier[136,137] name="b"
  body[15]: ExpressionStatement[139,148]
    expression: BinaryExpression[139,147] operator=">>"
      left: UpdateExpression[139,142] operator="--"
        argument: Identifier[139,140] name="a"
      right: Identifier[146,147] name="b"
  body[16]: ExpressionStatement[149,158]
    expression: BinaryExpression[149,157] operator=">="
      left: UpdateExpression[149,152] operator="--"
        argument: Identifier[149,150] name="a"
      right: Identifier[156,157] name="b"
```

## prints {"mode":"beautify"}: code

```
(-a).b;
(-a)();
(-a) ** b;
++a ** b;
a++ ** b;
typeof (a ** b);
- -a;
+ +a;
- --a;
+ ++a;
a - -b;
a + +b;
a < !--b;
x = !--a;
a-- > b;
a-- >> b;
a-- >= b;
```

## prints {"mode":"minify"}: code

```
(-a).b;(-a)();(-a)**b;++a**b;a++**b;typeof(a**b);- -a;+ +a;- --a;+ ++a;a- -b;a+ +b;a< !--b;x=!--a;a-- >b;a-- >>b;a-- >=b;
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
(-a).b,(-a)(),(-a)**b,++a**b,a++**b,a**b,- -a,+a,- --a,+ ++a,a- -b,a+ +b,a< !--b,x=!--a,a-- >b,a-- >>b,a-- >=b;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
(-a).b,(-a)(),(-a)**b,++a**b,a++**b,a**b,- -a,+a,- --a,+ ++a,a- -b,a+ +b,a< !--b,x=!--a,a-- >b,a-- >>b,a-- >=b;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
(-a).b,(-a)(),(-a)**b,++a**b,a++**b,a**b,- -a,+a,- --a,+ ++a,a- -b,a+ +b,a< !--b,x=!--a,a-- >b,a-- >>b,a-- >=b;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
(-a).b,(-a)(),(-a)**b,++a**b,a++**b,a**b,- -a,+a,- --a,+ ++a,a- -b,a+ +b,a< !--b,x=!--a,a-- >b,a-- >>b,a-- >=b

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
(-a).b,(-a)(),(-a)**b,++a**b,a++**b,a**b,- -a,+a,- --a,+ ++a,a- -b,a+ +b,a< !--b,x=!--a,a-- >b,a-- >>b,a-- >=b;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
(-a).b,(-a)(),(-a)**b,++a**b,a++**b,a**b,- -a,+a,- --a,+ ++a,a- -b,a+ +b,a< !--b,x=!--a,a-- >b,a-- >>b,a-- >=b;
```

## prints {"mode":"copy"}: code

```
(-a).b; (-a)(); (-a) ** b; (++a) ** b; (a++) ** b; typeof (a ** b); - -a; + +a; - --a; + ++a; a - -b; a + +b; a < !--b; x = !--a; a-- > b; a-- >> b; a-- >= b;
```
