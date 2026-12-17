## tokenizes: tokens

```
([0,1] num[1,3]=1 )[3,4] .[4,5] name[5,13] ([13,14] )[14,15] ;[15,16] ([17,18] num[18,20]=1 )[20,21] .[21,22] name[22,30] ?.[30,32] ([32,33] )[33,34] ;[34,35] ([36,37] num[37,39]=1 )[39,40] ?.[40,42] name[42,50] ([50,51] )[51,52] ;[52,53] ([54,55] num[55,56] )[56,57] .[57,58] name[58,66] ([66,67] )[67,68] ;[68,69] ([70,71] num[71,72] )[72,73] ?.[73,75] name[75,83] ([83,84] )[84,85] ;[85,86] ([88,89] num[89,91]=1 )[91,92] .[92,93] name[93,101] ;[101,102] ([103,104] num[104,106]=1 )[106,107] ?.[107,109] name[109,117] ;[117,118] name[120,121] [[121,122] num[122,124]=1 ][124,125] .[125,126] name[126,134] ([134,135] )[135,136] ;[136,137] name[138,139] [[139,140] num[140,142]=1 ][142,143] .[143,144] name[144,152] ?.[152,154] ([154,155] )[155,156] ;[156,157] name[158,159] [[159,160] num[160,162]=1 ][162,163] ?.[163,165] name[165,173] ([173,174] )[174,175] ;[175,176] name[177,178] ?.[178,180] [[180,181] num[181,183]=1 ][183,184] .[184,185] name[185,193] ([193,194] )[194,195] ;[195,196] name[198,199] [[199,200] num[200,202]=1 ][202,203] .[203,204] name[204,212] ;[212,213] name[214,215] [[215,216] num[216,218]=1 ][218,219] ?.[219,221] name[221,229] ;[229,230] name[231,232] ?.[232,234] [[234,235] num[235,237]=1 ][237,238] .[238,239] name[239,247] ;[247,248] end=249
```

## parses: tree

```
Program[0,249] sourceType="module"
  body[0]: ExpressionStatement[0,16]
    expression: CallExpression[0,15]
      callee: MemberExpression[0,13]
        object: Literal[1,3] value=1 raw="1."
        property: Identifier[5,13] name="toString"
  body[1]: ExpressionStatement[17,35]
    expression: ChainExpression[17,34]
      expression: CallExpression[17,34] optional
        callee: MemberExpression[17,30]
          object: Literal[18,20] value=1 raw="1."
          property: Identifier[22,30] name="toString"
  body[2]: ExpressionStatement[36,53]
    expression: ChainExpression[36,52]
      expression: CallExpression[36,52]
        callee: MemberExpression[36,50] optional
          object: Literal[37,39] value=1 raw="1."
          property: Identifier[42,50] name="toString"
  body[3]: ExpressionStatement[54,69]
    expression: CallExpression[54,68]
      callee: MemberExpression[54,66]
        object: Literal[55,56] value=1 raw="1"
        property: Identifier[58,66] name="toString"
  body[4]: ExpressionStatement[70,86]
    expression: ChainExpression[70,85]
      expression: CallExpression[70,85]
        callee: MemberExpression[70,83] optional
          object: Literal[71,72] value=1 raw="1"
          property: Identifier[75,83] name="toString"
  body[5]: ExpressionStatement[88,102]
    expression: MemberExpression[88,101]
      object: Literal[89,91] value=1 raw="1."
      property: Identifier[93,101] name="toString"
  body[6]: ExpressionStatement[103,118]
    expression: ChainExpression[103,117]
      expression: MemberExpression[103,117] optional
        object: Literal[104,106] value=1 raw="1."
        property: Identifier[109,117] name="toString"
  body[7]: ExpressionStatement[120,137]
    expression: CallExpression[120,136]
      callee: MemberExpression[120,134]
        object: MemberExpression[120,125] computed
          object: Identifier[120,121] name="a"
          property: Literal[122,124] value=1 raw="1."
        property: Identifier[126,134] name="toString"
  body[8]: ExpressionStatement[138,157]
    expression: ChainExpression[138,156]
      expression: CallExpression[138,156] optional
        callee: MemberExpression[138,152]
          object: MemberExpression[138,143] computed
            object: Identifier[138,139] name="a"
            property: Literal[140,142] value=1 raw="1."
          property: Identifier[144,152] name="toString"
  body[9]: ExpressionStatement[158,176]
    expression: ChainExpression[158,175]
      expression: CallExpression[158,175]
        callee: MemberExpression[158,173] optional
          object: MemberExpression[158,163] computed
            object: Identifier[158,159] name="a"
            property: Literal[160,162] value=1 raw="1."
          property: Identifier[165,173] name="toString"
  body[10]: ExpressionStatement[177,196]
    expression: ChainExpression[177,195]
      expression: CallExpression[177,195]
        callee: MemberExpression[177,193]
          object: MemberExpression[177,184] computed optional
            object: Identifier[177,178] name="a"
            property: Literal[181,183] value=1 raw="1."
          property: Identifier[185,193] name="toString"
  body[11]: ExpressionStatement[198,213]
    expression: MemberExpression[198,212]
      object: MemberExpression[198,203] computed
        object: Identifier[198,199] name="a"
        property: Literal[200,202] value=1 raw="1."
      property: Identifier[204,212] name="toString"
  body[12]: ExpressionStatement[214,230]
    expression: ChainExpression[214,229]
      expression: MemberExpression[214,229] optional
        object: MemberExpression[214,219] computed
          object: Identifier[214,215] name="a"
          property: Literal[216,218] value=1 raw="1."
        property: Identifier[221,229] name="toString"
  body[13]: ExpressionStatement[231,248]
    expression: ChainExpression[231,247]
      expression: MemberExpression[231,247]
        object: MemberExpression[231,238] computed optional
          object: Identifier[231,232] name="a"
          property: Literal[235,237] value=1 raw="1."
        property: Identifier[239,247] name="toString"
```

## prints {"mode":"beautify"}: code

```
1..toString();
1..toString?.();
1?.toString();
1..toString();
1?.toString();

1..toString;
1?.toString;

a[1].toString();
a[1].toString?.();
a[1]?.toString();
a?.[1].toString();

a[1].toString;
a[1]?.toString;
a?.[1].toString;
```

## prints {"mode":"minify"}: code

```
1..toString();1..toString?.();1?.toString();1..toString();1?.toString();1..toString;1?.toString;a[1].toString();a[1].toString?.();a[1]?.toString();a?.[1].toString();a[1].toString;a[1]?.toString;a?.[1].toString;
```

## prints {"mode":"copy"}: code

```
(1.).toString();
(1.).toString?.();
(1.)?.toString();
(1).toString();
(1)?.toString();

(1.).toString;
(1.)?.toString;

a[1.].toString();
a[1.].toString?.();
a[1.]?.toString();
a?.[1.].toString();

a[1.].toString;
a[1.]?.toString;
a?.[1.].toString;

```
