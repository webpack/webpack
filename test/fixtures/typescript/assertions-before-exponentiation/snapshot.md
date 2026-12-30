## blanks: code

```
a      ** c;
a             ** c;
a      ** c ** d;
a      ** c + d;
a      ** c     ;
a           ** d;
a++      ** c;
(a + b)      ** d;
(-a)      ** c;
a && b      ** d;
a  ** b;
a + b      + d;
a * b      + d;
a ** b      * d;
a + b      === d;
a < b      === d;
(a + b)      * d;
(a < b)             + d;

```

## writes TypeScript's nodes: tree

```
Program[0,309] sourceType="module"
  body[0]: ExpressionStatement[0,12]
    expression: BinaryExpression[0,11] operator="**"
      left: TSAsExpression[0,6]
        expression: Identifier[0,1] name="a"
        typeAnnotation: TSTypeReference[5,6]
          typeName: Identifier[5,6] name="B"
      right: Identifier[10,11] name="c"
  body[1]: ExpressionStatement[13,32]
    expression: BinaryExpression[13,31] operator="**"
      left: TSSatisfiesExpression[13,26]
        expression: Identifier[13,14] name="a"
        typeAnnotation: TSTypeReference[25,26]
          typeName: Identifier[25,26] name="B"
      right: Identifier[30,31] name="c"
  body[2]: ExpressionStatement[33,50]
    expression: BinaryExpression[33,49] operator="**"
      left: TSAsExpression[33,39]
        expression: Identifier[33,34] name="a"
        typeAnnotation: TSTypeReference[38,39]
          typeName: Identifier[38,39] name="B"
      right: BinaryExpression[43,49] operator="**"
        left: Identifier[43,44] name="c"
        right: Identifier[48,49] name="d"
  body[3]: ExpressionStatement[51,67]
    expression: BinaryExpression[51,66] operator="+"
      left: BinaryExpression[51,62] operator="**"
        left: TSAsExpression[51,57]
          expression: Identifier[51,52] name="a"
          typeAnnotation: TSTypeReference[56,57]
            typeName: Identifier[56,57] name="B"
        right: Identifier[61,62] name="c"
      right: Identifier[65,66] name="d"
  body[4]: ExpressionStatement[68,85]
    expression: TSAsExpression[68,84]
      expression: BinaryExpression[68,79] operator="**"
        left: TSAsExpression[68,74]
          expression: Identifier[68,69] name="a"
          typeAnnotation: TSTypeReference[73,74]
            typeName: Identifier[73,74] name="B"
        right: Identifier[78,79] name="c"
      typeAnnotation: TSTypeReference[83,84]
        typeName: Identifier[83,84] name="D"
  body[5]: ExpressionStatement[86,103]
    expression: BinaryExpression[86,102] operator="**"
      left: TSAsExpression[86,97]
        expression: TSAsExpression[86,92]
          expression: Identifier[86,87] name="a"
          typeAnnotation: TSTypeReference[91,92]
            typeName: Identifier[91,92] name="B"
        typeAnnotation: TSTypeReference[96,97]
          typeName: Identifier[96,97] name="C"
      right: Identifier[101,102] name="d"
  body[6]: ExpressionStatement[104,118]
    expression: BinaryExpression[104,117] operator="**"
      left: TSAsExpression[104,112]
        expression: UpdateExpression[104,107] operator="++"
          argument: Identifier[104,105] name="a"
        typeAnnotation: TSTypeReference[111,112]
          typeName: Identifier[111,112] name="B"
      right: Identifier[116,117] name="c"
  body[7]: ExpressionStatement[119,137]
    expression: BinaryExpression[119,136] operator="**"
      left: TSAsExpression[119,131]
        expression: BinaryExpression[120,125] operator="+"
          left: Identifier[120,121] name="a"
          right: Identifier[124,125] name="b"
        typeAnnotation: TSTypeReference[130,131]
          typeName: Identifier[130,131] name="C"
      right: Identifier[135,136] name="d"
  body[8]: ExpressionStatement[138,153]
    expression: BinaryExpression[138,152] operator="**"
      left: TSAsExpression[138,147]
        expression: UnaryExpression[139,141] prefix operator="-"
          argument: Identifier[140,141] name="a"
        typeAnnotation: TSTypeReference[146,147]
          typeName: Identifier[146,147] name="B"
      right: Identifier[151,152] name="c"
  body[9]: ExpressionStatement[154,171]
    expression: LogicalExpression[154,170] operator="&&"
      left: Identifier[154,155] name="a"
      right: BinaryExpression[159,170] operator="**"
        left: TSAsExpression[159,165]
          expression: Identifier[159,160] name="b"
          typeAnnotation: TSTypeReference[164,165]
            typeName: Identifier[164,165] name="C"
        right: Identifier[169,170] name="d"
  body[10]: ExpressionStatement[172,180]
    expression: BinaryExpression[172,179] operator="**"
      left: TSNonNullExpression[172,174]
        expression: Identifier[172,173] name="a"
      right: Identifier[178,179] name="b"
  body[11]: ExpressionStatement[181,196]
    expression: BinaryExpression[181,195] operator="+"
      left: TSAsExpression[181,191]
        expression: BinaryExpression[181,186] operator="+"
          left: Identifier[181,182] name="a"
          right: Identifier[185,186] name="b"
        typeAnnotation: TSTypeReference[190,191]
          typeName: Identifier[190,191] name="C"
      right: Identifier[194,195] name="d"
  body[12]: ExpressionStatement[197,212]
    expression: BinaryExpression[197,211] operator="+"
      left: TSAsExpression[197,207]
        expression: BinaryExpression[197,202] operator="*"
          left: Identifier[197,198] name="a"
          right: Identifier[201,202] name="b"
        typeAnnotation: TSTypeReference[206,207]
          typeName: Identifier[206,207] name="C"
      right: Identifier[210,211] name="d"
  body[13]: ExpressionStatement[213,229]
    expression: BinaryExpression[213,228] operator="*"
      left: TSAsExpression[213,224]
        expression: BinaryExpression[213,219] operator="**"
          left: Identifier[213,214] name="a"
          right: Identifier[218,219] name="b"
        typeAnnotation: TSTypeReference[223,224]
          typeName: Identifier[223,224] name="C"
      right: Identifier[227,228] name="d"
  body[14]: ExpressionStatement[230,247]
    expression: BinaryExpression[230,246] operator="==="
      left: TSAsExpression[230,240]
        expression: BinaryExpression[230,235] operator="+"
          left: Identifier[230,231] name="a"
          right: Identifier[234,235] name="b"
        typeAnnotation: TSTypeReference[239,240]
          typeName: Identifier[239,240] name="C"
      right: Identifier[245,246] name="d"
  body[15]: ExpressionStatement[248,265]
    expression: BinaryExpression[248,264] operator="==="
      left: TSAsExpression[248,258]
        expression: BinaryExpression[248,253] operator="<"
          left: Identifier[248,249] name="a"
          right: Identifier[252,253] name="b"
        typeAnnotation: TSTypeReference[257,258]
          typeName: Identifier[257,258] name="C"
      right: Identifier[263,264] name="d"
  body[16]: ExpressionStatement[266,283]
    expression: BinaryExpression[266,282] operator="*"
      left: TSAsExpression[266,278]
        expression: BinaryExpression[267,272] operator="+"
          left: Identifier[267,268] name="a"
          right: Identifier[271,272] name="b"
        typeAnnotation: TSTypeReference[277,278]
          typeName: Identifier[277,278] name="C"
      right: Identifier[281,282] name="d"
  body[17]: ExpressionStatement[284,308]
    expression: BinaryExpression[284,307] operator="+"
      left: TSSatisfiesExpression[284,303]
        expression: BinaryExpression[285,290] operator="<"
          left: Identifier[285,286] name="a"
          right: Identifier[289,290] name="b"
        typeAnnotation: TSTypeReference[302,303]
          typeName: Identifier[302,303] name="C"
      right: Identifier[306,307] name="d"
```

## tokenizes: tokens

```
name[0,1] **[7,9] name[10,11] ;[11,12] name[13,14] **[27,29] name[30,31] ;[31,32] name[33,34] **[40,42] name[43,44] **[45,47] name[48,49] ;[49,50] name[51,52] **[58,60] name[61,62] +/-[63,64] name[65,66] ;[66,67] name[68,69] **[75,77] name[78,79] ;[84,85] name[86,87] **[98,100] name[101,102] ;[102,103] name[104,105] ++/--[105,107] **[113,115] name[116,117] ;[117,118] ([119,120] name[120,121] +/-[122,123] name[124,125] )[125,126] **[132,134] name[135,136] ;[136,137] ([138,139] +/-[139,140] name[140,141] )[141,142] **[148,150] name[151,152] ;[152,153] name[154,155] &&[156,158] name[159,160] **[166,168] name[169,170] ;[170,171] name[172,173] **[175,177] name[178,179] ;[179,180] name[181,182] +/-[183,184] name[185,186] +/-[192,193] name[194,195] ;[195,196] name[197,198] *[199,200] name[201,202] +/-[208,209] name[210,211] ;[211,212] name[213,214] **[215,217] name[218,219] *[225,226] name[227,228] ;[228,229] name[230,231] +/-[232,233] name[234,235] ==/!=/===/!==[241,244] name[245,246] ;[246,247] name[248,249] </>/<=/>=[250,251] name[252,253] ==/!=/===/!==[259,262] name[263,264] ;[264,265] ([266,267] name[267,268] +/-[269,270] name[271,272] )[272,273] *[279,280] name[281,282] ;[282,283] ([284,285] name[285,286] </>/<=/>=[287,288] name[289,290] )[290,291] +/-[304,305] name[306,307] ;[307,308] end=309
```

## parses: tree

```
Program[0,309] sourceType="module"
  body[0]: ExpressionStatement[0,12]
    expression: BinaryExpression[0,11] operator="**"
      left: Identifier[0,1] name="a"
      right: Identifier[10,11] name="c"
  body[1]: ExpressionStatement[13,32]
    expression: BinaryExpression[13,31] operator="**"
      left: Identifier[13,14] name="a"
      right: Identifier[30,31] name="c"
  body[2]: ExpressionStatement[33,50]
    expression: BinaryExpression[33,49] operator="**"
      left: Identifier[33,34] name="a"
      right: BinaryExpression[43,49] operator="**"
        left: Identifier[43,44] name="c"
        right: Identifier[48,49] name="d"
  body[3]: ExpressionStatement[51,67]
    expression: BinaryExpression[51,66] operator="+"
      left: BinaryExpression[51,62] operator="**"
        left: Identifier[51,52] name="a"
        right: Identifier[61,62] name="c"
      right: Identifier[65,66] name="d"
  body[4]: ExpressionStatement[68,85]
    expression: BinaryExpression[68,79] operator="**"
      left: Identifier[68,69] name="a"
      right: Identifier[78,79] name="c"
  body[5]: ExpressionStatement[86,103]
    expression: BinaryExpression[86,102] operator="**"
      left: Identifier[86,87] name="a"
      right: Identifier[101,102] name="d"
  body[6]: ExpressionStatement[104,118]
    expression: BinaryExpression[104,117] operator="**"
      left: UpdateExpression[104,107] operator="++"
        argument: Identifier[104,105] name="a"
      right: Identifier[116,117] name="c"
  body[7]: ExpressionStatement[119,137]
    expression: BinaryExpression[119,136] operator="**"
      left: BinaryExpression[120,125] operator="+"
        left: Identifier[120,121] name="a"
        right: Identifier[124,125] name="b"
      right: Identifier[135,136] name="d"
  body[8]: ExpressionStatement[138,153]
    expression: BinaryExpression[138,152] operator="**"
      left: UnaryExpression[139,141] prefix operator="-"
        argument: Identifier[140,141] name="a"
      right: Identifier[151,152] name="c"
  body[9]: ExpressionStatement[154,171]
    expression: LogicalExpression[154,170] operator="&&"
      left: Identifier[154,155] name="a"
      right: BinaryExpression[159,170] operator="**"
        left: Identifier[159,160] name="b"
        right: Identifier[169,170] name="d"
  body[10]: ExpressionStatement[172,180]
    expression: BinaryExpression[172,179] operator="**"
      left: Identifier[172,173] name="a"
      right: Identifier[178,179] name="b"
  body[11]: ExpressionStatement[181,196]
    expression: BinaryExpression[181,195] operator="+"
      left: BinaryExpression[181,186] operator="+"
        left: Identifier[181,182] name="a"
        right: Identifier[185,186] name="b"
      right: Identifier[194,195] name="d"
  body[12]: ExpressionStatement[197,212]
    expression: BinaryExpression[197,211] operator="+"
      left: BinaryExpression[197,202] operator="*"
        left: Identifier[197,198] name="a"
        right: Identifier[201,202] name="b"
      right: Identifier[210,211] name="d"
  body[13]: ExpressionStatement[213,229]
    expression: BinaryExpression[213,228] operator="*"
      left: BinaryExpression[213,219] operator="**"
        left: Identifier[213,214] name="a"
        right: Identifier[218,219] name="b"
      right: Identifier[227,228] name="d"
  body[14]: ExpressionStatement[230,247]
    expression: BinaryExpression[230,246] operator="==="
      left: BinaryExpression[230,235] operator="+"
        left: Identifier[230,231] name="a"
        right: Identifier[234,235] name="b"
      right: Identifier[245,246] name="d"
  body[15]: ExpressionStatement[248,265]
    expression: BinaryExpression[248,264] operator="==="
      left: BinaryExpression[248,253] operator="<"
        left: Identifier[248,249] name="a"
        right: Identifier[252,253] name="b"
      right: Identifier[263,264] name="d"
  body[16]: ExpressionStatement[266,283]
    expression: BinaryExpression[266,282] operator="*"
      left: BinaryExpression[267,272] operator="+"
        left: Identifier[267,268] name="a"
        right: Identifier[271,272] name="b"
      right: Identifier[281,282] name="d"
  body[17]: ExpressionStatement[284,308]
    expression: BinaryExpression[284,307] operator="+"
      left: BinaryExpression[285,290] operator="<"
        left: Identifier[285,286] name="a"
        right: Identifier[289,290] name="b"
      right: Identifier[306,307] name="d"
```

## prints {"mode":"beautify"}: code

```
a ** c;
a ** c;
a ** (c ** d);
a ** c + d;
a ** c;
a ** d;
a++ ** c;
(a + b) ** d;
(-a) ** c;
a && b ** d;
a ** b;
a + b + d;
a * b + d;
a ** b * d;
a + b === d;
a < b === d;
(a + b) * d;
(a < b) + d;
```

## prints {"mode":"minify"}: code

```
a**c;a**c;a**(c**d);a**c+d;a**c;a**d;a++**c;(a+b)**d;(-a)**c;a&&b**d;a**b;a+b+d;a*b+d;a**b*d;a+b===d;a<b===d;(a+b)*d;(a<b)+d;
```

## prints {"mode":"copy"}: code

```
a      ** c;
a             ** c;
a      ** c ** d;
a      ** c + d;
a      ** c     ;
a           ** d;
a++      ** c;
(a + b)      ** d;
(-a)      ** c;
a && b      ** d;
a  ** b;
a + b      + d;
a * b      + d;
a ** b      * d;
a + b      === d;
a < b      === d;
(a + b)      * d;
(a < b)             + d;

```

## prints {"typescript":true,"mode":"beautify"}: code

```
(a as B) ** c;
(a satisfies B) ** c;
(a as B) ** (c ** d);
(a as B) ** c + d;
((a as B) ** c) as D;
(a as B as C) ** d;
(a++ as B) ** c;
((a + b) as C) ** d;
(-a as B) ** c;
a && (b as C) ** d;
a! ** b;
((a + b) as C) + d;
((a * b) as C) + d;
((a ** b) as C) * d;
((a + b) as C) === d;
((a < b) as C) === d;
((a + b) as C) * d;
((a < b) satisfies C) + d;
```

## prints {"typescript":true,"mode":"minify"}: code

```
(a as B)**c;(a satisfies B)**c;(a as B)**(c**d);(a as B)**c+d;((a as B)**c)as D;(a as B as C)**d;(a++as B)**c;((a+b)as C)**d;(-a as B)**c;a&&(b as C)**d;a!**b;((a+b)as C)+d;((a*b)as C)+d;((a**b)as C)*d;((a+b)as C)===d;((a<b)as C)===d;((a+b)as C)*d;((a<b)satisfies C)+d;
```
