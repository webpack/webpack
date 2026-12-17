## tokenizes: tokens

```
comment[0,51|2,51|0,2]// for[52,55] ([56,57] ;[57,58] ;[58,59] )[59,60] {[61,62] if[65,67] ([68,69] name[69,78] )[78,79] continue[80,88] comment[92,111|94,111|92,94]// ;[114,115] ([115,116] name[116,129] ||[130,132] [[133,134] ][134,135] )[135,136] .[136,137] name[137,141] ([141,142] )[142,143] }[144,145] name[147,150] :[150,151] for[152,155] ([156,157] ;[157,158] ;[158,159] )[159,160] {[161,162] if[165,167] ([168,169] name[169,178] )[178,179] continue[180,188] name[189,192] comment[196,215|198,215|196,198]// ;[218,219] ([219,220] name[220,233] ||[234,236] [[237,238] ][238,239] )[239,240] .[240,241] name[241,245] ([245,246] )[246,247] }[248,249] for[251,254] ([255,256] ;[256,257] ;[257,258] )[258,259] {[260,261] break[264,269] comment[270,280|272,280|270,272]// ;[283,284] continue[287,295] comment[296,306|298,306|296,298]// ;[309,310] }[311,312] for[314,317] ([318,319] ;[319,320] ;[320,321] )[321,322] {[323,324] break[327,332] comment[335,345|337,345|335,337]// ;[348,349] continue[352,360] comment[363,373|365,373|363,365]// ;[376,377] }[378,379] for[381,384] ([385,386] ;[386,387] ;[387,388] )[388,389] {[390,391] break[394,399] comment[400,413|402,411|400,402]/* ;[416,417] continue[420,428] comment[429,442|431,440|429,431]/* ;[445,446] }[447,448] for[450,453] ([454,455] ;[455,456] ;[456,457] )[457,458] {[459,460] break[463,468] comment[471,484|473,482|471,473]/* ;[487,488] continue[491,499] comment[502,515|504,513|502,504]/* ;[518,519] }[520,521] end=522
```

## parses: tree

```
Program[0,522] sourceType="module"
  body[0]: ForStatement[52,145]
    body: BlockStatement[61,145]
      body[0]: IfStatement[65,115]
        test: Identifier[69,78] name="condition"
        consequent: ContinueStatement[80,115]
      body[1]: ExpressionStatement[115,143]
        expression: CallExpression[115,143]
          callee: MemberExpression[115,141]
            object: LogicalExpression[116,135] operator="||"
              left: Identifier[116,129] name="possibleArray"
              right: ArrayExpression[133,135]
            property: Identifier[137,141] name="sort"
  body[1]: LabeledStatement[147,249]
    label: Identifier[147,150] name="lbl"
    body: ForStatement[152,249]
      body: BlockStatement[161,249]
        body[0]: IfStatement[165,219]
          test: Identifier[169,178] name="condition"
          consequent: ContinueStatement[180,219]
            label: Identifier[189,192] name="lbl"
        body[1]: ExpressionStatement[219,247]
          expression: CallExpression[219,247]
            callee: MemberExpression[219,245]
              object: LogicalExpression[220,239] operator="||"
                left: Identifier[220,233] name="possibleArray"
                right: ArrayExpression[237,239]
              property: Identifier[241,245] name="sort"
  body[2]: ForStatement[251,312]
    body: BlockStatement[260,312]
      body[0]: BreakStatement[264,284]
      body[1]: ContinueStatement[287,310]
  body[3]: ForStatement[314,379]
    body: BlockStatement[323,379]
      body[0]: BreakStatement[327,349]
      body[1]: ContinueStatement[352,377]
  body[4]: ForStatement[381,448]
    body: BlockStatement[390,448]
      body[0]: BreakStatement[394,417]
      body[1]: ContinueStatement[420,446]
  body[5]: ForStatement[450,521]
    body: BlockStatement[459,521]
      body[0]: BreakStatement[463,488]
      body[1]: ContinueStatement[491,519]
```

## prints {"mode":"beautify"}: code

```
for (;;) {
  if (condition) continue;
  (possibleArray || []).sort();
}

lbl: for (;;) {
  if (condition) continue lbl;
  (possibleArray || []).sort();
}

for (;;) {
  break;
  continue;
}

for (;;) {
  break;
  continue;
}

for (;;) {
  break;
  continue;
}

for (;;) {
  break;
  continue;
}
```

## prints {"mode":"minify"}: code

```
for(;;){if(condition)continue;(possibleArray||[]).sort()}lbl:for(;;){if(condition)continue lbl;(possibleArray||[]).sort()}for(;;){break;continue}for(;;){break;continue}for(;;){break;continue}for(;;){break;continue}
```

## prints {"mode":"copy"}: code

```
// https://github.com/prettier/prettier/issues/7126
for (;;) {
  if (condition) continue

  // breaking comment
  ;(possibleArray || []).sort()
}

lbl: for (;;) {
  if (condition) continue lbl

  // breaking comment
  ;(possibleArray || []).sort()
}

for (;;) {
  break // comment
  ;
  continue // comment
  ;
}

for (;;) {
  break
  // comment
  ;
  continue
  // comment
  ;
}

for (;;) {
  break /* comment */
  ;
  continue /* comment */
  ;
}

for (;;) {
  break
  /* comment */
  ;
  continue
  /* comment */
  ;
}

```
