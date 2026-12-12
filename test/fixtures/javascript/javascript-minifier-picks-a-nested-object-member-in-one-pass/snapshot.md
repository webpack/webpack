## tokenizes: tokens

```
name[0,1] ([1,2] {[2,3] name[4,5] :[5,6] {[7,8] name[9,10] :[10,11] num[12,13] }[14,15] }[16,17] .[17,18] name[18,19] .[19,20] name[20,21] )[21,22] ;[22,23] name[24,25] ([25,26] {[26,27] name[28,29] :[29,30] [[31,32] num[32,33] ,[33,34] num[35,36] ][36,37] }[38,39] .[39,40] name[40,41] [[41,42] num[42,43] ][43,44] ,[44,45] [[46,47] {[47,48] name[49,50] :[50,51] num[52,53] }[54,55] ][55,56] [[56,57] num[57,58] ][58,59] .[59,60] name[60,61] ,[61,62] {[63,64] name[65,66] :[66,67] {[68,69] name[70,71] :[71,72] {[73,74] name[75,76] :[76,77] num[78,79] }[80,81] }[82,83] }[84,85] .[85,86] name[86,87] .[87,88] name[88,89] .[89,90] name[90,91] )[91,92] ;[92,93] name[94,95] ([95,96] {[96,97] name[98,99] :[99,100] [[101,102] num[102,103] ][103,104] }[105,106] .[106,107] name[107,108] .[108,109] name[109,115] ,[115,116] {[117,118] name[119,120] :[120,121] string[122,126|123,125]="ab" }[127,128] .[128,129] name[129,130] .[130,131] name[131,137] )[137,138] ;[138,139] end=140
```

## parses: tree

```
Program[0,140] sourceType="module"
  body[0]: ExpressionStatement[0,23]
    expression: CallExpression[0,22]
      callee: Identifier[0,1] name="g"
      arguments: MemberExpression[2,21]
        object: MemberExpression[2,19]
          object: ObjectExpression[2,17]
            properties: Property[4,15] kind="init"
              key: Identifier[4,5] name="a"
              value: ObjectExpression[7,15]
                properties: Property[9,13] kind="init"
                  key: Identifier[9,10] name="b"
                  value: Literal[12,13] value=2 raw="2"
          property: Identifier[18,19] name="a"
        property: Identifier[20,21] name="b"
  body[1]: ExpressionStatement[24,93]
    expression: CallExpression[24,92]
      callee: Identifier[24,25] name="g"
      arguments[0]: MemberExpression[26,44] computed
        object: MemberExpression[26,41]
          object: ObjectExpression[26,39]
            properties: Property[28,37] kind="init"
              key: Identifier[28,29] name="a"
              value: ArrayExpression[31,37]
                elements[0]: Literal[32,33] value=1 raw="1"
                elements[1]: Literal[35,36] value=2 raw="2"
          property: Identifier[40,41] name="a"
        property: Literal[42,43] value=1 raw="1"
      arguments[1]: MemberExpression[46,61]
        object: MemberExpression[46,59] computed
          object: ArrayExpression[46,56]
            elements: ObjectExpression[47,55]
              properties: Property[49,53] kind="init"
                key: Identifier[49,50] name="b"
                value: Literal[52,53] value=2 raw="2"
          property: Literal[57,58] value=0 raw="0"
        property: Identifier[60,61] name="b"
      arguments[2]: MemberExpression[63,91]
        object: MemberExpression[63,89]
          object: MemberExpression[63,87]
            object: ObjectExpression[63,85]
              properties: Property[65,83] kind="init"
                key: Identifier[65,66] name="a"
                value: ObjectExpression[68,83]
                  properties: Property[70,81] kind="init"
                    key: Identifier[70,71] name="b"
                    value: ObjectExpression[73,81]
                      properties: Property[75,79] kind="init"
                        key: Identifier[75,76] name="c"
                        value: Literal[78,79] value=3 raw="3"
            property: Identifier[86,87] name="a"
          property: Identifier[88,89] name="b"
        property: Identifier[90,91] name="c"
  body[2]: ExpressionStatement[94,139]
    expression: CallExpression[94,138]
      callee: Identifier[94,95] name="g"
      arguments[0]: MemberExpression[96,115]
        object: MemberExpression[96,108]
          object: ObjectExpression[96,106]
            properties: Property[98,104] kind="init"
              key: Identifier[98,99] name="a"
              value: ArrayExpression[101,104]
                elements: Literal[102,103] value=1 raw="1"
          property: Identifier[107,108] name="a"
        property: Identifier[109,115] name="length"
      arguments[1]: MemberExpression[117,137]
        object: MemberExpression[117,130]
          object: ObjectExpression[117,128]
            properties: Property[119,126] kind="init"
              key: Identifier[119,120] name="a"
              value: Literal[122,126] value="ab" raw="\"ab\""
          property: Identifier[129,130] name="a"
        property: Identifier[131,137] name="length"
```

## prints {"mode":"beautify"}: code

```
g({ a: { b: 2 } }.a.b);
g({ a: [1, 2] }.a[1], [{ b: 2 }][0].b, { a: { b: { c: 3 } } }.a.b.c);
g({ a: [1] }.a.length, { a: "ab" }.a.length);
```

## prints {"mode":"minify"}: code

```
g({a:{b:2}}.a.b);g({a:[1,2]}.a[1],[{b:2}][0].b,{a:{b:{c:3}}}.a.b.c);g({a:[1]}.a.length,{a:"ab"}.a.length);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
g(2),g(2,2,3),g(1,2);
```

## prints {"mode":"copy"}: code

```
g({ a: { b: 2 } }.a.b);
g({ a: [1, 2] }.a[1], [{ b: 2 }][0].b, { a: { b: { c: 3 } } }.a.b.c);
g({ a: [1] }.a.length, { a: "ab" }.a.length);

```
