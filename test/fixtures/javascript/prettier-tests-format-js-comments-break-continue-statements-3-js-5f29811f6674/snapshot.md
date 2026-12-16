## tokenizes: tokens

```
comment[0,51|2,51|0,2]// for[52,55] ([56,57] ;[57,58] ;[58,59] )[59,60] {[61,62] if[65,67] ([68,69] name[69,78] )[78,79] {[79,80] continue[81,89] comment[93,112|95,112|93,95]// ;[115,116] ([116,117] name[117,130] ||[131,133] [[134,135] ][135,136] )[136,137] .[137,138] name[138,142] ([142,143] )[143,144] }[147,148] }[149,150] name[152,155] :[155,156] for[157,160] ([161,162] ;[162,163] ;[163,164] )[164,165] {[166,167] if[170,172] ([173,174] name[174,183] )[183,184] {[184,185] continue[186,194] name[195,198] comment[202,221|204,221|202,204]// ;[224,225] ([225,226] name[226,239] ||[240,242] [[243,244] ][244,245] )[245,246] .[246,247] name[247,251] ([251,252] )[252,253] }[256,257] }[258,259] name[261,264] :[264,265] for[266,269] ([270,271] ;[271,272] ;[272,273] )[273,274] {[275,276] if[279,281] ([282,283] name[283,292] )[292,293] {[293,294] comment[299,317|301,317|299,301]// continue[322,330] name[349,352] comment[358,377|360,377|358,360]// ;[382,383] ([383,384] name[384,397] ||[398,400] [[401,402] ][402,403] )[403,404] .[404,405] name[405,409] ([409,410] )[410,411] }[414,415] if[418,420] ([421,422] name[422,431] )[431,432] {[432,433] comment[438,456|440,456|438,440]// break[461,466] name[485,488] ;[488,489] comment[495,514|497,514|495,497]// ;[519,520] ([520,521] name[521,534] ||[535,537] [[538,539] ][539,540] )[540,541] .[541,542] name[542,546] ([546,547] )[547,548] }[551,552] }[553,554] end=555
```

## parses: tree

```
Program[0,555] sourceType="module"
  body[0]: ForStatement[52,150]
    body: BlockStatement[61,150]
      body: IfStatement[65,148]
        test: Identifier[69,78] name="condition"
        consequent: BlockStatement[79,148]
          body[0]: ContinueStatement[81,116]
          body[1]: ExpressionStatement[116,144]
            expression: CallExpression[116,144]
              callee: MemberExpression[116,142]
                object: LogicalExpression[117,136] operator="||"
                  left: Identifier[117,130] name="possibleArray"
                  right: ArrayExpression[134,136]
                property: Identifier[138,142] name="sort"
  body[1]: LabeledStatement[152,259]
    label: Identifier[152,155] name="lbl"
    body: ForStatement[157,259]
      body: BlockStatement[166,259]
        body: IfStatement[170,257]
          test: Identifier[174,183] name="condition"
          consequent: BlockStatement[184,257]
            body[0]: ContinueStatement[186,225]
              label: Identifier[195,198] name="lbl"
            body[1]: ExpressionStatement[225,253]
              expression: CallExpression[225,253]
                callee: MemberExpression[225,251]
                  object: LogicalExpression[226,245] operator="||"
                    left: Identifier[226,239] name="possibleArray"
                    right: ArrayExpression[243,245]
                  property: Identifier[247,251] name="sort"
  body[2]: LabeledStatement[261,554]
    label: Identifier[261,264] name="lbl"
    body: ForStatement[266,554]
      body: BlockStatement[275,554]
        body[0]: IfStatement[279,415]
          test: Identifier[283,292] name="condition"
          consequent: BlockStatement[293,415]
            body[0]: ContinueStatement[322,383]
              label: Identifier[349,352] name="lbl"
            body[1]: ExpressionStatement[383,411]
              expression: CallExpression[383,411]
                callee: MemberExpression[383,409]
                  object: LogicalExpression[384,403] operator="||"
                    left: Identifier[384,397] name="possibleArray"
                    right: ArrayExpression[401,403]
                  property: Identifier[405,409] name="sort"
        body[1]: IfStatement[418,552]
          test: Identifier[422,431] name="condition"
          consequent: BlockStatement[432,552]
            body[0]: BreakStatement[461,489]
              label: Identifier[485,488] name="lbl"
            body[1]: EmptyStatement[519,520]
            body[2]: ExpressionStatement[520,548]
              expression: CallExpression[520,548]
                callee: MemberExpression[520,546]
                  object: LogicalExpression[521,540] operator="||"
                    left: Identifier[521,534] name="possibleArray"
                    right: ArrayExpression[538,540]
                  property: Identifier[542,546] name="sort"
```

## prints {"mode":"beautify"}: code

```
for (;;) {
  if (condition) {
    continue;
    (possibleArray || []).sort();
  }
}

lbl: for (;;) {
  if (condition) {
    continue lbl;
    (possibleArray || []).sort();
  }
}

lbl: for (;;) {
  if (condition) {
    continue lbl;
    (possibleArray || []).sort();
  }
  if (condition) {
    break lbl;
    (possibleArray || []).sort();
  }
}
```

## prints {"mode":"minify"}: code

```
for(;;){if(condition){continue;(possibleArray||[]).sort()}}lbl:for(;;){if(condition){continue lbl;(possibleArray||[]).sort()}}lbl:for(;;){if(condition){continue lbl;(possibleArray||[]).sort()}if(condition){break lbl;(possibleArray||[]).sort()}}
```

## prints {"mode":"copy"}: code

```
// https://github.com/prettier/prettier/issues/7126
for (;;) {
  if (condition){ continue

  // breaking comment
  ;(possibleArray || []).sort()
  }
}

lbl: for (;;) {
  if (condition){ continue lbl

  // breaking comment
  ;(possibleArray || []).sort()
  }
}

lbl: for (;;) {
  if (condition){
    // prettier-ignore
    continue                   lbl

    // breaking comment
    ;(possibleArray || []).sort()
  }
  if (condition){
    // prettier-ignore
    break                   lbl;

    // breaking comment
    ;(possibleArray || []).sort()
  }
}

```
