## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] +/-[7,8] ([8,9] name[9,10] ([10,11] )[11,12] ,[12,13] name[14,15] )[15,16] ;[16,17] else[18,22] name[23,24] ([24,25] )[25,26] ;[26,27] if[28,30] ([31,32] name[32,33] )[33,34] ([35,36] function[36,44] ([45,46] )[46,47] {[48,49] name[50,51] ([51,52] )[52,53] ;[53,54] name[55,56] ([56,57] )[57,58] }[59,60] )[60,61] ([61,62] )[62,63] ;[63,64] else[65,69] name[70,71] ([71,72] )[72,73] ;[73,74] if[75,77] ([78,79] name[79,80] )[80,81] name[82,83] ([83,84] )[84,85] &&[86,88] num[89,90] ?[91,92] name[93,94] ([94,95] )[95,96] :[97,98] name[99,100] ([100,101] )[101,102] ;[102,103] else[104,108] name[109,110] ([110,111] )[111,112] ;[112,113] if[114,116] ([117,118] name[118,119] )[119,120] !/~[121,122] ([122,123] name[123,124] ([124,125] )[125,126] &&[127,129] name[130,131] ([131,132] )[132,133] )[133,134] ;[134,135] else[136,140] name[141,142] ([142,143] )[143,144] ;[144,145] for[146,149] ([150,151] ;[151,152] ;[152,153] )[153,154] {[155,156] if[157,159] ([160,161] name[161,162] ([162,163] )[163,164] )[164,165] {[166,167] void[168,172] ([173,174] name[174,175] ([175,176] )[176,177] ,[177,178] name[179,180] ([180,181] )[181,182] )[182,183] ;[183,184] continue[185,193] }[194,195] name[196,197] ([197,198] )[198,199] }[200,201] end=202
```

## parses: tree

```
Program[0,202] sourceType="module"
  body[0]: IfStatement[0,27]
    test: Identifier[4,5] name="t"
    consequent: ExpressionStatement[7,17]
      expression: UnaryExpression[7,16] prefix operator="-"
        argument: SequenceExpression[9,15]
          expressions[0]: CallExpression[9,12]
            callee: Identifier[9,10] name="a"
          expressions[1]: Identifier[14,15] name="b"
    alternate: ExpressionStatement[23,27]
      expression: CallExpression[23,26]
        callee: Identifier[23,24] name="c"
  body[1]: IfStatement[28,74]
    test: Identifier[32,33] name="t"
    consequent: ExpressionStatement[35,64]
      expression: CallExpression[35,63]
        callee: FunctionExpression[36,60]
          body: BlockStatement[48,60]
            body[0]: ExpressionStatement[50,54]
              expression: CallExpression[50,53]
                callee: Identifier[50,51] name="a"
            body[1]: ExpressionStatement[55,58]
              expression: CallExpression[55,58]
                callee: Identifier[55,56] name="b"
    alternate: ExpressionStatement[70,74]
      expression: CallExpression[70,73]
        callee: Identifier[70,71] name="c"
  body[2]: IfStatement[75,113]
    test: Identifier[79,80] name="t"
    consequent: ExpressionStatement[82,103]
      expression: ConditionalExpression[82,102]
        test: LogicalExpression[82,90] operator="&&"
          left: CallExpression[82,85]
            callee: Identifier[82,83] name="x"
          right: Literal[89,90] value=0 raw="0"
        consequent: CallExpression[93,96]
          callee: Identifier[93,94] name="a"
        alternate: CallExpression[99,102]
          callee: Identifier[99,100] name="b"
    alternate: ExpressionStatement[109,113]
      expression: CallExpression[109,112]
        callee: Identifier[109,110] name="c"
  body[3]: IfStatement[114,145]
    test: Identifier[118,119] name="t"
    consequent: ExpressionStatement[121,135]
      expression: UnaryExpression[121,134] prefix operator="!"
        argument: LogicalExpression[123,133] operator="&&"
          left: CallExpression[123,126]
            callee: Identifier[123,124] name="a"
          right: CallExpression[130,133]
            callee: Identifier[130,131] name="b"
    alternate: ExpressionStatement[141,145]
      expression: CallExpression[141,144]
        callee: Identifier[141,142] name="c"
  body[4]: ForStatement[146,201]
    body: BlockStatement[155,201]
      body[0]: IfStatement[157,195]
        test: CallExpression[161,164]
          callee: Identifier[161,162] name="t"
        consequent: BlockStatement[166,195]
          body[0]: ExpressionStatement[168,184]
            expression: UnaryExpression[168,183] prefix operator="void"
              argument: SequenceExpression[174,182]
                expressions[0]: CallExpression[174,177]
                  callee: Identifier[174,175] name="a"
                expressions[1]: CallExpression[179,182]
                  callee: Identifier[179,180] name="b"
          body[1]: ContinueStatement[185,193]
      body[1]: ExpressionStatement[196,199]
        expression: CallExpression[196,199]
          callee: Identifier[196,197] name="c"
```

## prints {"mode":"beautify"}: code

```
if (t) -(a(), b); else c();
if (t) (
  function () {
    a();
    b();
  }
)(); else c();
if (t) x() && 0 ? a() : b(); else c();
if (t) !(a() && b()); else c();
for (;;) {
  if (t()) {
    void (a(), b());
    continue;
  }
  c();
}
```

## prints {"mode":"minify"}: code

```
if(t)-(a(),b);else c();if(t)(function(){a();b()})();else c();if(t)x()&&0?a():b();else c();if(t)!(a()&&b());else c();for(;;){if(t()){void(a(),b());continue}c()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
for(t?-(a(),b):c(),t?(a(),b()):c(),t?(x(),b()):c(),t?!a()||!b():c();;)t()?(a(),b()):c();
```

## prints {"mode":"copy"}: code

```
if (t) -(a(), b); else c(); if (t) (function () { a(); b() })(); else c(); if (t) x() && 0 ? a() : b(); else c(); if (t) !(a() && b()); else c(); for (;;) { if (t()) { void (a(), b()); continue } c() }

```
