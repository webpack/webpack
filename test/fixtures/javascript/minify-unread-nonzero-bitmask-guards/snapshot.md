## tokenizes: tokens

```
name[0,4] ([4,5] num[5,6] |[7,8] name[9,10] ([10,11] )[11,12] ?[13,14] name[15,16] ([16,17] )[17,18] :[19,20] name[21,22] ([22,23] )[23,24] )[24,25] ;[25,26] name[27,31] ([31,32] num[32,42] |[43,44] name[45,46] ([46,47] )[47,48] ?[49,50] name[51,52] ([52,53] )[53,54] :[55,56] name[57,58] ([58,59] )[59,60] )[60,61] ;[61,62] name[63,67] ([67,68] +/-[68,69] num[69,70] |[71,72] name[73,74] ([74,75] )[75,76] ?[77,78] name[79,80] ([80,81] )[81,82] :[83,84] name[85,86] ([86,87] )[87,88] )[88,89] ;[89,90] name[91,95] ([95,96] name[96,97] ([97,98] )[98,99] |[100,101] num[102,103] ?[104,105] name[106,107] ([107,108] )[108,109] :[110,111] name[112,113] ([113,114] )[114,115] )[115,116] ;[116,117] name[118,122] ([122,123] +/-[123,124] num[124,134] |[135,136] name[137,138] ([138,139] )[139,140] ?[141,142] name[143,144] ([144,145] )[145,146] :[147,148] name[149,150] ([150,151] )[151,152] )[152,153] ;[153,154] name[155,159] ([159,160] ([160,161] num[161,162] |[163,164] name[165,166] ([166,167] )[167,168] )[168,169] &&[170,172] name[173,174] ([174,175] )[175,176] )[176,177] ;[177,178] name[179,183] ([183,184] ([184,185] num[185,186] |[187,188] name[189,190] ([190,191] )[191,192] )[192,193] ||[194,196] name[197,198] ([198,199] )[199,200] )[200,201] ;[201,202] name[203,207] ([207,208] num[208,209] |[210,211] name[212,213] ([213,214] )[214,215] ?[216,217] name[218,219] ([219,220] )[220,221] :[222,223] comment[224,241|226,239|224,226]/* name[242,243] ([243,244] )[244,245] )[245,246] ;[246,247] end=248
```

## parses: tree

```
Program[0,248] sourceType="module"
  body[0]: ExpressionStatement[0,26]
    expression: CallExpression[0,25]
      callee: Identifier[0,4] name="pure"
      arguments: ConditionalExpression[5,24]
        test: BinaryExpression[5,12] operator="|"
          left: Literal[5,6] value=0 raw="0"
          right: CallExpression[9,12]
            callee: Identifier[9,10] name="a"
        consequent: CallExpression[15,18]
          callee: Identifier[15,16] name="b"
        alternate: CallExpression[21,24]
          callee: Identifier[21,22] name="c"
  body[1]: ExpressionStatement[27,62]
    expression: CallExpression[27,61]
      callee: Identifier[27,31] name="pure"
      arguments: ConditionalExpression[32,60]
        test: BinaryExpression[32,48] operator="|"
          left: Literal[32,42] value=4294967296 raw="4294967296"
          right: CallExpression[45,48]
            callee: Identifier[45,46] name="a"
        consequent: CallExpression[51,54]
          callee: Identifier[51,52] name="b"
        alternate: CallExpression[57,60]
          callee: Identifier[57,58] name="c"
  body[2]: ExpressionStatement[63,90]
    expression: CallExpression[63,89]
      callee: Identifier[63,67] name="pure"
      arguments: ConditionalExpression[68,88]
        test: BinaryExpression[68,76] operator="|"
          left: UnaryExpression[68,70] prefix operator="-"
            argument: Literal[69,70] value=0 raw="0"
          right: CallExpression[73,76]
            callee: Identifier[73,74] name="a"
        consequent: CallExpression[79,82]
          callee: Identifier[79,80] name="b"
        alternate: CallExpression[85,88]
          callee: Identifier[85,86] name="c"
  body[3]: ExpressionStatement[91,117]
    expression: CallExpression[91,116]
      callee: Identifier[91,95] name="pure"
      arguments: ConditionalExpression[96,115]
        test: BinaryExpression[96,103] operator="|"
          left: CallExpression[96,99]
            callee: Identifier[96,97] name="a"
          right: Literal[102,103] value=1 raw="1"
        consequent: CallExpression[106,109]
          callee: Identifier[106,107] name="b"
        alternate: CallExpression[112,115]
          callee: Identifier[112,113] name="c"
  body[4]: ExpressionStatement[118,154]
    expression: CallExpression[118,153]
      callee: Identifier[118,122] name="pure"
      arguments: ConditionalExpression[123,152]
        test: BinaryExpression[123,140] operator="|"
          left: UnaryExpression[123,134] prefix operator="-"
            argument: Literal[124,134] value=2147483648 raw="2147483648"
          right: CallExpression[137,140]
            callee: Identifier[137,138] name="a"
        consequent: CallExpression[143,146]
          callee: Identifier[143,144] name="b"
        alternate: CallExpression[149,152]
          callee: Identifier[149,150] name="c"
  body[5]: ExpressionStatement[155,178]
    expression: CallExpression[155,177]
      callee: Identifier[155,159] name="pure"
      arguments: LogicalExpression[160,176] operator="&&"
        left: BinaryExpression[161,168] operator="|"
          left: Literal[161,162] value=1 raw="1"
          right: CallExpression[165,168]
            callee: Identifier[165,166] name="a"
        right: CallExpression[173,176]
          callee: Identifier[173,174] name="b"
  body[6]: ExpressionStatement[179,202]
    expression: CallExpression[179,201]
      callee: Identifier[179,183] name="pure"
      arguments: LogicalExpression[184,200] operator="||"
        left: BinaryExpression[185,192] operator="|"
          left: Literal[185,186] value=1 raw="1"
          right: CallExpression[189,192]
            callee: Identifier[189,190] name="a"
        right: CallExpression[197,200]
          callee: Identifier[197,198] name="c"
  body[7]: ExpressionStatement[203,247]
    expression: CallExpression[203,246]
      callee: Identifier[203,207] name="pure"
      arguments: ConditionalExpression[208,245]
        test: BinaryExpression[208,215] operator="|"
          left: Literal[208,209] value=1 raw="1"
          right: CallExpression[212,215]
            callee: Identifier[212,213] name="a"
        consequent: CallExpression[218,221]
          callee: Identifier[218,219] name="b"
        alternate: CallExpression[242,245]
          callee: Identifier[242,243] name="c"
```

## prints {"mode":"beautify"}: code

```
pure(0 | a() ? b() : c());
pure(4294967296 | a() ? b() : c());
pure(-0 | a() ? b() : c());
pure(a() | 1 ? b() : c());
pure(-2147483648 | a() ? b() : c());
pure(1 | a() && b());
pure(1 | a() || c());
pure(1 | a() ? b() : c());
```

## prints {"mode":"minify"}: code

```
pure(0|a()?b():c());pure(4294967296|a()?b():c());pure(-0|a()?b():c());pure(a()|1?b():c());pure(-0x80000000|a()?b():c());pure(1|a()&&b());pure(1|a()||c());pure(1|a()?b():c());
```

## prints {"mode":"minify","compress":{"defaults":false,"pure_funcs":["pure"],"side_effects":true},"mangle":false}: code

```
0|a()?b():c();4294967296|a()?b():c();-0|a()?b():c();a()|1,b();-0x80000000|a()?b():c();1|a()&&b();1|a()||c();1|a(),b();
```

## prints {"mode":"minify","compress":{"pure_funcs":["pure"]},"mangle":false}: code

```
0|a()?b():c(),4294967296|a()?b():c(),-0|a()?b():c(),a()|1,b(),-0x80000000|a()?b():c(),1|a()&&b(),1|a()||c(),1|a(),b();
```

## prints {"mode":"minify","compress":{"pure_funcs":["pure"],"side_effects":false},"mangle":false}: code

```
pure(0|a()?b():c()),pure(4294967296|a()?b():c()),pure(-0|a()?b():c()),pure(a()|1?b():c()),pure(-0x80000000|a()?b():c()),pure(1|a()&&b()),pure(1|a()||c()),pure(1|a()?b():c());
```

## prints {"mode":"copy"}: code

```
pure(0 | a() ? b() : c());
pure(4294967296 | a() ? b() : c());
pure(-0 | a() ? b() : c());
pure(a() | 1 ? b() : c());
pure(-2147483648 | a() ? b() : c());
pure((1 | a()) && b());
pure((1 | a()) || c());
pure(1 | a() ? b() : /* kept branch */ c());

```

## prints {"mode":"minify","compress":{"pure_funcs":["pure"]},"mangle":false,"format":{"comments":"all"}}: code

```
0|a()?b():c(),4294967296|a()?b():c(),-0|a()?b():c(),a()|1,b(),-0x80000000|a()?b():c(),1|a()&&b(),1|a()||c(),pure(1|a()?b():/* kept branch */c());
```
