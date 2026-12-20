## tokenizes: tokens

```
name[0,4] comment[4,10|6,10|4,6]// ([11,12] )[12,13] name[14,18] comment[19,25|21,25|19,21]// ([26,27] )[27,28] name[29,33] ([33,34] comment[34,40|36,40|34,36]// )[43,44] name[45,49] ([52,53] comment[53,59|55,59|53,55]// )[62,63] name[64,68] ([68,69] comment[72,78|74,78|72,74]// )[81,82] name[83,87] comment[87,93|89,93|87,89]// ?.[94,96] ([96,97] )[100,101] name[102,106] comment[106,112|108,112|106,108]// ?.[113,115] ([115,116] )[119,120] name[121,125] ?.[125,127] comment[127,133|129,133|127,129]// ([134,135] )[138,139] name[141,145] comment[145,154|147,152|145,147]/* ([155,156] )[156,157] name[158,162] comment[163,172|165,170|163,165]/* ([173,174] )[174,175] name[176,180] comment[180,189|182,187|180,182]/* ([189,190] )[190,191] name[192,196] ([196,197] comment[197,206|199,204|197,199]/* )[209,210] name[211,215] ([215,216] comment[219,228|221,226|219,221]/* )[231,232] name[233,237] comment[237,246|239,244|237,239]/* ?.[246,248] ([249,250] )[250,251] name[252,256] comment[256,265|258,263|256,258]/* ?.[266,268] ([269,270] )[270,271] name[272,276] comment[277,286|279,284|277,279]/* ?.[286,288] ([289,290] )[290,291] name[293,297] comment[297,306|299,304|297,299]/* ?.[307,309] ([310,311] )[311,312] name[313,317] ?.[317,319] comment[319,328|321,326|319,321]/* ([329,330] )[330,331] name[332,336] ?.[337,339] comment[339,348|341,346|339,341]/* ([349,350] )[350,351] name[352,356] ?.[357,359] comment[360,369|362,367|360,362]/* ([370,371] )[371,372] end=373
```

## parses: tree

```
Program[0,373] sourceType="module"
  body[0]: ExpressionStatement[0,13]
    expression: CallExpression[0,13]
      callee: Identifier[0,4] name="call"
  body[1]: ExpressionStatement[14,28]
    expression: CallExpression[14,28]
      callee: Identifier[14,18] name="call"
  body[2]: ExpressionStatement[29,44]
    expression: CallExpression[29,44]
      callee: Identifier[29,33] name="call"
  body[3]: ExpressionStatement[45,63]
    expression: CallExpression[45,63]
      callee: Identifier[45,49] name="call"
  body[4]: ExpressionStatement[64,82]
    expression: CallExpression[64,82]
      callee: Identifier[64,68] name="call"
  body[5]: ExpressionStatement[83,101]
    expression: ChainExpression[83,101]
      expression: CallExpression[83,101] optional
        callee: Identifier[83,87] name="call"
  body[6]: ExpressionStatement[102,120]
    expression: ChainExpression[102,120]
      expression: CallExpression[102,120] optional
        callee: Identifier[102,106] name="call"
  body[7]: ExpressionStatement[121,139]
    expression: ChainExpression[121,139]
      expression: CallExpression[121,139] optional
        callee: Identifier[121,125] name="call"
  body[8]: ExpressionStatement[141,157]
    expression: CallExpression[141,157]
      callee: Identifier[141,145] name="call"
  body[9]: ExpressionStatement[158,175]
    expression: CallExpression[158,175]
      callee: Identifier[158,162] name="call"
  body[10]: ExpressionStatement[176,191]
    expression: CallExpression[176,191]
      callee: Identifier[176,180] name="call"
  body[11]: ExpressionStatement[192,210]
    expression: CallExpression[192,210]
      callee: Identifier[192,196] name="call"
  body[12]: ExpressionStatement[211,232]
    expression: CallExpression[211,232]
      callee: Identifier[211,215] name="call"
  body[13]: ExpressionStatement[233,251]
    expression: ChainExpression[233,251]
      expression: CallExpression[233,251] optional
        callee: Identifier[233,237] name="call"
  body[14]: ExpressionStatement[252,271]
    expression: ChainExpression[252,271]
      expression: CallExpression[252,271] optional
        callee: Identifier[252,256] name="call"
  body[15]: ExpressionStatement[272,291]
    expression: ChainExpression[272,291]
      expression: CallExpression[272,291] optional
        callee: Identifier[272,276] name="call"
  body[16]: ExpressionStatement[293,312]
    expression: ChainExpression[293,312]
      expression: CallExpression[293,312] optional
        callee: Identifier[293,297] name="call"
  body[17]: ExpressionStatement[313,331]
    expression: ChainExpression[313,331]
      expression: CallExpression[313,331] optional
        callee: Identifier[313,317] name="call"
  body[18]: ExpressionStatement[332,351]
    expression: ChainExpression[332,351]
      expression: CallExpression[332,351] optional
        callee: Identifier[332,336] name="call"
  body[19]: ExpressionStatement[352,372]
    expression: ChainExpression[352,372]
      expression: CallExpression[352,372] optional
        callee: Identifier[352,356] name="call"
```

## prints {"mode":"beautify"}: code

```
call();
call();
call();
call();
call();
call?.();
call?.();
call?.();

call();
call();
call();
call();
call();
call?.();
call?.();
call?.();

call?.();
call?.();
call?.();
call?.();
```

## prints {"mode":"minify"}: code

```
call();call();call();call();call();call?.();call?.();call?.();call();call();call();call();call();call?.();call?.();call?.();call?.();call?.();call?.();call?.();
```

## prints {"mode":"copy"}: code

```
call// 101
()
call
// 102
()
call(// 103
  )
call
  (// 104
  )
call(
  // 105
  )
call// 106
?.(
  )
call// 107
?.(
  )
call?.// 108
(
  )

call/* 201 */
()
call
/* 202 */
()
call/* 203 */()
call(/* 204 */
  )
call(
  /* 205 */
  )
call/* 206 */?.
()
call/* 207 */
?.
()
call
/* 208 */?.
()

call/* 209 */
?.
()
call?./* 210 */
()
call
?./* 211 */
()
call
?.
/* 212 */
()

```
