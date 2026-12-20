## tokenizes: tokens

```
name[0,1] ([1,2] comment[3,8|5,8|3,5]// name[11,12] ,[12,13] name[14,15] )[16,17] ;[17,18] name[19,20] ?.[20,22] ([22,23] comment[24,30|26,30|24,26]// name[33,34] ,[34,35] name[36,37] )[38,39] ;[39,40] name[41,42] ([42,43] comment[44,49|46,49|44,46]// name[52,53] ,[53,54] name[55,56] )[57,58] ;[58,59] new[60,63] name[64,65] ([65,66] comment[67,72|69,72|67,69]// name[75,76] ,[76,77] name[78,79] )[80,81] ;[81,82] new[83,86] name[87,88] ([88,89] comment[90,95|92,95|90,92]// name[98,99] ,[99,100] name[101,102] )[103,104] ;[104,105] name[107,108] ([108,109] comment[110,118|112,116|110,112]/* name[121,122] ,[122,123] name[124,125] )[126,127] ;[127,128] name[129,130] ?.[130,132] ([132,133] comment[134,143|136,141|134,136]/* name[146,147] ,[147,148] name[149,150] )[151,152] ;[152,153] name[154,155] ([155,156] comment[157,165|159,163|157,159]/* name[168,169] ,[169,170] name[171,172] )[173,174] ;[174,175] name[176,177] ([177,178] comment[178,186|180,184|178,180]/* name[187,188] ,[188,189] name[190,191] )[192,193] ;[193,194] name[195,196] ([196,197] comment[198,207|200,205|198,200]/* name[208,209] ,[209,210] name[211,212] )[213,214] ;[214,215] new[216,219] name[220,221] ([221,222] comment[223,231|225,229|223,225]/* name[234,235] ,[235,236] name[237,238] )[239,240] ;[240,241] new[242,245] name[246,247] ([247,248] comment[249,257|251,255|249,251]/* name[260,261] ,[261,262] name[263,264] )[265,266] ;[266,267] new[268,271] name[272,273] ([273,274] comment[274,282|276,280|274,276]/* name[282,283] ,[283,284] name[285,286] )[287,288] ;[288,289] new[290,293] name[294,295] ([295,296] comment[297,305|299,303|297,299]/* name[305,306] ,[306,307] name[308,309] )[310,311] ;[311,312] import[314,320] ([320,321] comment[321,326|323,326|321,323]// name[327,328] )[328,329] ;[329,330] import[331,337] ([337,338] comment[339,344|341,344|339,341]// name[345,346] )[346,347] ;[347,348] import[349,355] ([355,356] comment[356,364|358,362|356,358]/* name[365,366] )[366,367] ;[367,368] import[369,375] ([375,376] comment[377,385|379,383|377,379]/* name[386,387] )[387,388] ;[388,389] import[390,396] ([396,397] comment[398,406|400,404|398,400]/* name[406,407] )[407,408] ;[408,409] import[410,416] ([416,417] comment[417,425|419,423|417,419]/* name[425,426] )[426,427] ;[427,428] end=429
```

## parses: tree

```
Program[0,429] sourceType="module"
  body[0]: ExpressionStatement[0,18]
    expression: CallExpression[0,17]
      callee: Identifier[0,1] name="a"
      arguments[0]: Identifier[11,12] name="b"
      arguments[1]: Identifier[14,15] name="c"
  body[1]: ExpressionStatement[19,40]
    expression: ChainExpression[19,39]
      expression: CallExpression[19,39] optional
        callee: Identifier[19,20] name="a"
        arguments[0]: Identifier[33,34] name="b"
        arguments[1]: Identifier[36,37] name="c"
  body[2]: ExpressionStatement[41,59]
    expression: CallExpression[41,58]
      callee: Identifier[41,42] name="a"
      arguments[0]: Identifier[52,53] name="b"
      arguments[1]: Identifier[55,56] name="c"
  body[3]: ExpressionStatement[60,82]
    expression: NewExpression[60,81]
      callee: Identifier[64,65] name="A"
      arguments[0]: Identifier[75,76] name="b"
      arguments[1]: Identifier[78,79] name="c"
  body[4]: ExpressionStatement[83,105]
    expression: NewExpression[83,104]
      callee: Identifier[87,88] name="A"
      arguments[0]: Identifier[98,99] name="b"
      arguments[1]: Identifier[101,102] name="c"
  body[5]: ExpressionStatement[107,128]
    expression: CallExpression[107,127]
      callee: Identifier[107,108] name="a"
      arguments[0]: Identifier[121,122] name="b"
      arguments[1]: Identifier[124,125] name="c"
  body[6]: ExpressionStatement[129,153]
    expression: ChainExpression[129,152]
      expression: CallExpression[129,152] optional
        callee: Identifier[129,130] name="a"
        arguments[0]: Identifier[146,147] name="b"
        arguments[1]: Identifier[149,150] name="c"
  body[7]: ExpressionStatement[154,175]
    expression: CallExpression[154,174]
      callee: Identifier[154,155] name="a"
      arguments[0]: Identifier[168,169] name="b"
      arguments[1]: Identifier[171,172] name="c"
  body[8]: ExpressionStatement[176,194]
    expression: CallExpression[176,193]
      callee: Identifier[176,177] name="a"
      arguments[0]: Identifier[187,188] name="b"
      arguments[1]: Identifier[190,191] name="c"
  body[9]: ExpressionStatement[195,215]
    expression: CallExpression[195,214]
      callee: Identifier[195,196] name="a"
      arguments[0]: Identifier[208,209] name="b"
      arguments[1]: Identifier[211,212] name="c"
  body[10]: ExpressionStatement[216,241]
    expression: NewExpression[216,240]
      callee: Identifier[220,221] name="A"
      arguments[0]: Identifier[234,235] name="b"
      arguments[1]: Identifier[237,238] name="c"
  body[11]: ExpressionStatement[242,267]
    expression: NewExpression[242,266]
      callee: Identifier[246,247] name="A"
      arguments[0]: Identifier[260,261] name="b"
      arguments[1]: Identifier[263,264] name="c"
  body[12]: ExpressionStatement[268,289]
    expression: NewExpression[268,288]
      callee: Identifier[272,273] name="A"
      arguments[0]: Identifier[282,283] name="b"
      arguments[1]: Identifier[285,286] name="c"
  body[13]: ExpressionStatement[290,312]
    expression: NewExpression[290,311]
      callee: Identifier[294,295] name="A"
      arguments[0]: Identifier[305,306] name="b"
      arguments[1]: Identifier[308,309] name="c"
  body[14]: ExpressionStatement[314,330]
    expression: ImportExpression[314,329]
      source: Identifier[327,328] name="b"
  body[15]: ExpressionStatement[331,348]
    expression: ImportExpression[331,347]
      source: Identifier[345,346] name="b"
  body[16]: ExpressionStatement[349,368]
    expression: ImportExpression[349,367]
      source: Identifier[365,366] name="b"
  body[17]: ExpressionStatement[369,389]
    expression: ImportExpression[369,388]
      source: Identifier[386,387] name="b"
  body[18]: ExpressionStatement[390,409]
    expression: ImportExpression[390,408]
      source: Identifier[406,407] name="b"
  body[19]: ExpressionStatement[410,428]
    expression: ImportExpression[410,427]
      source: Identifier[425,426] name="b"
```

## prints {"mode":"beautify"}: code

```
a(b, c);
a?.(b, c);
a(b, c);
new A(b, c);
new A(b, c);

a(b, c);
a?.(b, c);
a(b, c);
a(b, c);
a(b, c);
new A(b, c);
new A(b, c);
new A(b, c);
new A(b, c);

import(b);
import(b);
import(b);
import(b);
import(b);
import(b);
```

## prints {"mode":"minify"}: code

```
a(b,c);a?.(b,c);a(b,c);new A(b,c);new A(b,c);a(b,c);a?.(b,c);a(b,c);a(b,c);a(b,c);new A(b,c);new A(b,c);new A(b,c);new A(b,c);import(b);import(b);import(b);import(b);import(b);import(b);
```

## prints {"mode":"copy"}: code

```
a( // 11
  b, c
);
a?.( // 112
  b, c
);
a(
// 12
  b, c
);
new A( // 13
  b, c
);
new A(
// 14
  b, c
);

a( /* 21 */
  b, c
);
a?.( /* 212 */
  b, c
);
a(
/* 22 */
  b, c
);
a(/* 23 */ b, c
);
a(
/* 232 */ b, c
);
new A( /* 24 */
  b, c
);
new A(
/* 25 */
  b, c
);
new A(/* 26 */b, c
);
new A(
/* 27 */b, c
);

import(// 31
b);
import(
// 32
b);
import(/* 33 */
b);
import(
/* 34 */
b);
import(
/* 35 */b);
import(/* 36 */b);

```
