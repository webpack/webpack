## tokenizes: tokens

```
comment[0,64|2,64|0,2]// name[65,72] .[72,73] name[73,76] ([76,77] name[77,81] .[81,82] name[82,87] ([87,88] num[88,91] )[91,92] )[92,93] ;[93,94] name[95,102] .[102,103] name[103,106] ([106,107] name[107,111] .[111,112] name[112,116] ([116,117] num[117,120] )[120,121] )[121,122] ;[122,123] name[124,131] .[131,132] name[132,135] ([135,136] name[136,140] .[140,141] name[141,146] ([146,147] +/-[147,148] num[148,151] )[151,152] )[152,153] ;[153,154] name[155,162] .[162,163] name[163,166] ([166,167] name[167,171] .[171,172] name[172,176] ([176,177] num[177,178] )[178,179] )[179,180] ;[180,181] comment[183,249|185,249|183,185]// name[250,257] .[257,258] name[258,261] ([261,262] name[262,266] .[266,267] name[267,271] ([271,272] num[272,273] )[273,274] )[274,275] ;[275,276] comment[278,351|280,351|278,280]// name[352,359] .[359,360] name[360,363] ([363,364] name[364,368] .[368,369] name[369,373] ([373,374] name[374,378] .[378,379] name[379,383] ([383,384] num[384,385] )[385,386] )[386,387] )[387,388] ;[388,389] comment[391,469|393,469|391,393]// comment[470,534|472,534|470,472]// name[535,542] .[542,543] name[543,546] ([546,547] name[547,551] .[551,552] name[552,556] ([556,557] name[557,561] .[561,562] name[562,564] )[564,565] )[565,566] ;[566,567] comment[569,643|571,643|569,571]// name[644,651] .[651,652] name[652,655] ([655,656] name[656,660] .[660,661] name[661,665] ([665,666] name[666,670] .[670,671] name[671,672] )[672,673] )[673,674] ;[674,675] comment[677,751|679,751|677,679]// comment[752,822|754,822|752,754]// name[823,830] .[830,831] name[831,834] ([834,835] name[835,839] .[839,840] name[840,844] ([844,845] string[845,848|846,847]="2" )[848,849] )[849,850] ;[850,851] comment[853,928|855,928|853,855]// name[929,936] .[936,937] name[937,940] ([940,941] name[941,945] .[945,946] name[946,950] ([950,951] true[951,955] )[955,956] )[956,957] ;[957,958] name[959,966] .[966,967] name[967,970] ([970,971] name[971,975] .[975,976] name[976,980] ([980,981] null[981,985] )[985,986] )[986,987] ;[987,988] comment[990,1068|992,1068|990,992]// name[1069,1076] .[1076,1077] name[1077,1080] ([1080,1081] name[1081,1085] .[1085,1086] name[1086,1090] ([1090,1091] +/-[1091,1092] num[1092,1093] )[1093,1094] )[1094,1095] ;[1095,1096] comment[1098,1173|1100,1173|1098,1100]// comment[1174,1245|1176,1245|1174,1176]// name[1246,1253] .[1253,1254] name[1254,1257] ([1257,1258] name[1258,1262] .[1262,1263] name[1263,1267] ([1267,1268] string[1268,1289|1269,1288]="0x10000000000000000" )[1289,1290] )[1290,1291] ;[1291,1292] end=1293
```

## parses: tree

```
Program[0,1293] sourceType="module"
  body[0]: ExpressionStatement[65,94]
    expression: CallExpression[65,93]
      callee: MemberExpression[65,76]
        object: Identifier[65,72] name="console"
        property: Identifier[73,76] name="log"
      arguments: CallExpression[77,92]
        callee: MemberExpression[77,87]
          object: Identifier[77,81] name="Math"
          property: Identifier[82,87] name="floor"
        arguments: Literal[88,91] value=3.7 raw="3.7"
  body[1]: ExpressionStatement[95,123]
    expression: CallExpression[95,122]
      callee: MemberExpression[95,106]
        object: Identifier[95,102] name="console"
        property: Identifier[103,106] name="log"
      arguments: CallExpression[107,121]
        callee: MemberExpression[107,116]
          object: Identifier[107,111] name="Math"
          property: Identifier[112,116] name="ceil"
        arguments: Literal[117,120] value=3.2 raw="3.2"
  body[2]: ExpressionStatement[124,154]
    expression: CallExpression[124,153]
      callee: MemberExpression[124,135]
        object: Identifier[124,131] name="console"
        property: Identifier[132,135] name="log"
      arguments: CallExpression[136,152]
        callee: MemberExpression[136,146]
          object: Identifier[136,140] name="Math"
          property: Identifier[141,146] name="round"
        arguments: UnaryExpression[147,151] prefix operator="-"
          argument: Literal[148,151] value=1.5 raw="1.5"
  body[3]: ExpressionStatement[155,181]
    expression: CallExpression[155,180]
      callee: MemberExpression[155,166]
        object: Identifier[155,162] name="console"
        property: Identifier[163,166] name="log"
      arguments: CallExpression[167,179]
        callee: MemberExpression[167,176]
          object: Identifier[167,171] name="Math"
          property: Identifier[172,176] name="sqrt"
        arguments: Literal[177,178] value=4 raw="4"
  body[4]: ExpressionStatement[250,276]
    expression: CallExpression[250,275]
      callee: MemberExpression[250,261]
        object: Identifier[250,257] name="console"
        property: Identifier[258,261] name="log"
      arguments: CallExpression[262,274]
        callee: MemberExpression[262,271]
          object: Identifier[262,266] name="Math"
          property: Identifier[267,271] name="sqrt"
        arguments: Literal[272,273] value=2 raw="2"
  body[5]: ExpressionStatement[352,389]
    expression: CallExpression[352,388]
      callee: MemberExpression[352,363]
        object: Identifier[352,359] name="console"
        property: Identifier[360,363] name="log"
      arguments: CallExpression[364,387]
        callee: MemberExpression[364,373]
          object: Identifier[364,368] name="Math"
          property: Identifier[369,373] name="ceil"
        arguments: CallExpression[374,386]
          callee: MemberExpression[374,383]
            object: Identifier[374,378] name="Math"
            property: Identifier[379,383] name="sqrt"
          arguments: Literal[384,385] value=2 raw="2"
  body[6]: ExpressionStatement[535,567]
    expression: CallExpression[535,566]
      callee: MemberExpression[535,546]
        object: Identifier[535,542] name="console"
        property: Identifier[543,546] name="log"
      arguments: CallExpression[547,565]
        callee: MemberExpression[547,556]
          object: Identifier[547,551] name="Math"
          property: Identifier[552,556] name="sqrt"
        arguments: MemberExpression[557,564]
          object: Identifier[557,561] name="Math"
          property: Identifier[562,564] name="PI"
  body[7]: ExpressionStatement[644,675]
    expression: CallExpression[644,674]
      callee: MemberExpression[644,655]
        object: Identifier[644,651] name="console"
        property: Identifier[652,655] name="log"
      arguments: CallExpression[656,673]
        callee: MemberExpression[656,665]
          object: Identifier[656,660] name="Math"
          property: Identifier[661,665] name="sqrt"
        arguments: MemberExpression[666,672]
          object: Identifier[666,670] name="Math"
          property: Identifier[671,672] name="E"
  body[8]: ExpressionStatement[823,851]
    expression: CallExpression[823,850]
      callee: MemberExpression[823,834]
        object: Identifier[823,830] name="console"
        property: Identifier[831,834] name="log"
      arguments: CallExpression[835,849]
        callee: MemberExpression[835,844]
          object: Identifier[835,839] name="Math"
          property: Identifier[840,844] name="sqrt"
        arguments: Literal[845,848] value="2" raw="\"2\""
  body[9]: ExpressionStatement[929,958]
    expression: CallExpression[929,957]
      callee: MemberExpression[929,940]
        object: Identifier[929,936] name="console"
        property: Identifier[937,940] name="log"
      arguments: CallExpression[941,956]
        callee: MemberExpression[941,950]
          object: Identifier[941,945] name="Math"
          property: Identifier[946,950] name="sqrt"
        arguments: Literal[951,955] value=true raw="true"
  body[10]: ExpressionStatement[959,988]
    expression: CallExpression[959,987]
      callee: MemberExpression[959,970]
        object: Identifier[959,966] name="console"
        property: Identifier[967,970] name="log"
      arguments: CallExpression[971,986]
        callee: MemberExpression[971,980]
          object: Identifier[971,975] name="Math"
          property: Identifier[976,980] name="sqrt"
        arguments: Literal[981,985] raw="null"
  body[11]: ExpressionStatement[1069,1096]
    expression: CallExpression[1069,1095]
      callee: MemberExpression[1069,1080]
        object: Identifier[1069,1076] name="console"
        property: Identifier[1077,1080] name="log"
      arguments: CallExpression[1081,1094]
        callee: MemberExpression[1081,1090]
          object: Identifier[1081,1085] name="Math"
          property: Identifier[1086,1090] name="sqrt"
        arguments: UnaryExpression[1091,1093] prefix operator="-"
          argument: Literal[1092,1093] value=2 raw="2"
  body[12]: ExpressionStatement[1246,1292]
    expression: CallExpression[1246,1291]
      callee: MemberExpression[1246,1257]
        object: Identifier[1246,1253] name="console"
        property: Identifier[1254,1257] name="log"
      arguments: CallExpression[1258,1290]
        callee: MemberExpression[1258,1267]
          object: Identifier[1258,1262] name="Math"
          property: Identifier[1263,1267] name="sqrt"
        arguments: Literal[1268,1289] value="0x10000000000000000" raw="\"0x10000000000000000\""
```

## prints {"mode":"beautify"}: code

```
console.log(Math.floor(3.7));
console.log(Math.ceil(3.2));
console.log(Math.round(-1.5));
console.log(Math.sqrt(4));
console.log(Math.sqrt(2));
console.log(Math.ceil(Math.sqrt(2)));
console.log(Math.sqrt(Math.PI));
console.log(Math.sqrt(Math.E));
console.log(Math.sqrt("2"));
console.log(Math.sqrt(true));
console.log(Math.sqrt(null));
console.log(Math.sqrt(-2));
console.log(Math.sqrt("0x10000000000000000"));
```

## prints {"mode":"minify"}: code

```
console.log(Math.floor(3.7));console.log(Math.ceil(3.2));console.log(Math.round(-1.5));console.log(Math.sqrt(4));console.log(Math.sqrt(2));console.log(Math.ceil(Math.sqrt(2)));console.log(Math.sqrt(Math.PI));console.log(Math.sqrt(Math.E));console.log(Math.sqrt("2"));console.log(Math.sqrt(true));console.log(Math.sqrt(null));console.log(Math.sqrt(-2));console.log(Math.sqrt("0x10000000000000000"));
```

## prints {"compress":{"defaults":true,"toplevel":true,"passes":3},"mangle":false,"mode":"minify","module":false,"sourceType":"script"}: code

```
console.log(3),console.log(4),console.log(-1),console.log(2),console.log(Math.sqrt(2)),console.log(2),console.log(Math.sqrt(Math.PI)),console.log(Math.sqrt(Math.E)),console.log(Math.sqrt("2")),console.log(1),console.log(0),console.log(0/0),console.log(4294967296);
```

## prints {"mode":"copy"}: code

```
// Folded: the result is never longer than the call it replaces.
console.log(Math.floor(3.7));
console.log(Math.ceil(3.2));
console.log(Math.round(-1.5));
console.log(Math.sqrt(4));

// Not folded: `1.4142135623730951` is longer than `Math.sqrt(2)`.
console.log(Math.sqrt(2));

// Folded: the outer call collapses even though the inner one would grow.
console.log(Math.ceil(Math.sqrt(2)));

// Not folded: `1.7724538509055159` is exactly as long as the call, so folding
// it would only give the inliner a larger literal to duplicate.
console.log(Math.sqrt(Math.PI));

// Not folded: `1.6487212707001282` is one character longer than the call.
console.log(Math.sqrt(Math.E));

// Not folded: the argument is coerced by `cast_to_number`, so the call is
// foldable, but `1.4142135623730951` is longer than `Math.sqrt("2")`.
console.log(Math.sqrt("2"));

// Folded: coerced the same way, but `1` and `0` are shorter than the call.
console.log(Math.sqrt(true));
console.log(Math.sqrt(null));

// Folded: a unary argument is measurable, and `NaN` is shorter than the call.
console.log(Math.sqrt(-2));

// Folded: the hex literal overflows `u64` while being coerced to a number,
// but the guard still measures the string and `4294967296` is shorter.
console.log(Math.sqrt("0x10000000000000000"));

```

## prints {"mode":"minify","compress":{"defaults":true,"toplevel":true,"passes":3},"mangle":false}: code

```
console.log(3),console.log(4),console.log(-1),console.log(2),console.log(Math.sqrt(2)),console.log(2),console.log(Math.sqrt(Math.PI)),console.log(Math.sqrt(Math.E)),console.log(Math.sqrt("2")),console.log(1),console.log(0),console.log(0/0),console.log(4294967296);
```
