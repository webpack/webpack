## tokenizes: tokens

```
name[0,1] :[1,2] for[3,6] ([7,8] ;[8,9] ;[9,10] )[10,11] {[12,13] for[14,17] ([18,19] ;[19,20] ;[20,21] )[21,22] {[23,24] if[25,27] ([28,29] name[29,30] )[30,31] continue[32,40] name[41,42] ;[42,43] if[44,46] ([47,48] name[48,49] )[49,50] continue[51,59] name[60,61] ;[61,62] name[63,64] ([64,65] )[65,66] ;[66,67] }[68,69] }[70,71] comment[72,119|74,119|72,74]// name[120,121] :[121,122] for[123,126] ([127,128] ;[128,129] ;[129,130] )[130,131] {[132,133] name[134,135] :[135,136] for[137,140] ([141,142] ;[142,143] ;[143,144] )[144,145] {[146,147] if[148,150] ([151,152] name[152,153] )[153,154] break[155,160] name[161,162] ;[162,163] if[164,166] ([167,168] name[168,169] )[169,170] break[171,176] name[177,178] ;[178,179] name[180,181] ([181,182] )[182,183] ;[183,184] }[185,186] }[187,188] end=189
```

## parses: tree

```
Program[0,189] sourceType="module"
  body[0]: LabeledStatement[0,71]
    label: Identifier[0,1] name="x"
    body: ForStatement[3,71]
      body: BlockStatement[12,71]
        body: ForStatement[14,69]
          body: BlockStatement[23,69]
            body[0]: IfStatement[25,43]
              test: Identifier[29,30] name="a"
              consequent: ContinueStatement[32,43]
                label: Identifier[41,42] name="x"
            body[1]: IfStatement[44,62]
              test: Identifier[48,49] name="b"
              consequent: ContinueStatement[51,62]
                label: Identifier[60,61] name="x"
            body[2]: ExpressionStatement[63,67]
              expression: CallExpression[63,66]
                callee: Identifier[63,64] name="g"
  body[1]: LabeledStatement[120,188]
    label: Identifier[120,121] name="y"
    body: ForStatement[123,188]
      body: BlockStatement[132,188]
        body: LabeledStatement[134,186]
          label: Identifier[134,135] name="z"
          body: ForStatement[137,186]
            body: BlockStatement[146,186]
              body[0]: IfStatement[148,163]
                test: Identifier[152,153] name="c"
                consequent: BreakStatement[155,163]
                  label: Identifier[161,162] name="y"
              body[1]: IfStatement[164,179]
                test: Identifier[168,169] name="d"
                consequent: BreakStatement[171,179]
                  label: Identifier[177,178] name="z"
              body[2]: ExpressionStatement[180,184]
                expression: CallExpression[180,183]
                  callee: Identifier[180,181] name="h"
```

## prints {"mode":"beautify"}: code

```
x: for (;;) {
  for (;;) {
    if (a) continue x;
    if (b) continue x;
    g();
  }
}
y: for (;;) {
  z: for (;;) {
    if (c) break y;
    if (d) break z;
    h();
  }
}
```

## prints {"mode":"minify"}: code

```
x:for(;;){for(;;){if(a)continue x;if(b)continue x;g()}}y:for(;;){z:for(;;){if(c)break y;if(d)break z;h()}}
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
x:for(;;)for(;;){if(a||b)continue x;g()}y:for(;;)for(;;){if(c)break y;if(d)break;h()}
```

## prints {"mode":"copy"}: code

```
x: for (;;) { for (;;) { if (a) continue x; if (b) continue x; g(); } }
// Leaving by other labels, the two stay apart.
y: for (;;) { z: for (;;) { if (c) break y; if (d) break z; h(); } }

```
