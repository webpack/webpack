## tokenizes: tokens

```
([0,1] name[4,29] &&[30,32] name[35,60] &&[61,63] name[66,91] &&[92,94] name[97,122] &&[123,125] name[128,153] )[154,155] ([155,156] )[156,157] ;[157,158] ([160,161] name[164,166] &&[167,169] name[172,174] &&[175,177] name[180,182] &&[183,185] name[188,190] &&[191,193] name[196,198] )[199,200] ([200,201] )[201,202] ;[202,203] ([205,206] name[209,234] +/-[235,236] name[239,264] +/-[265,266] name[269,294] +/-[295,296] name[299,324] +/-[325,326] name[329,354] )[355,356] ([356,357] )[357,358] ;[358,359] ([361,362] name[365,367] +/-[368,369] name[372,374] +/-[375,376] name[379,381] +/-[382,383] name[386,388] +/-[389,390] name[393,395] )[396,397] ([397,398] )[398,399] ;[399,400] ([402,403] name[406,431] &&[432,434] name[437,462] &&[463,465] name[468,493] &&[494,496] name[499,524] &&[525,527] name[530,555] )[556,557] ([557,558] )[558,559] ([559,560] )[560,561] ([561,562] )[562,563] ;[563,564] ([566,567] name[570,595] &&[596,598] name[601,626] &&[627,629] name[632,657] &&[658,660] name[663,688] &&[689,691] name[694,719] )[720,721] ([721,722] name[725,750] &&[751,753] name[758,783] &&[784,786] name[791,816] &&[817,819] name[824,849] &&[850,852] name[857,882] )[883,884] ([884,885] name[888,913] &&[914,916] name[921,946] &&[947,949] name[954,979] &&[980,982] name[987,1012] &&[1013,1015] name[1020,1045] )[1046,1047] ([1047,1048] name[1051,1076] &&[1077,1079] name[1084,1109] &&[1110,1112] name[1117,1142] &&[1143,1145] name[1150,1175] &&[1176,1178] name[1183,1208] )[1209,1210] ;[1210,1211] end=1212
```

## parses: tree

```
Program[0,1212] sourceType="module"
  body[0]: ExpressionStatement[0,158]
    expression: CallExpression[0,157]
      callee: LogicalExpression[4,153] operator="&&"
        left: LogicalExpression[4,122] operator="&&"
          left: LogicalExpression[4,91] operator="&&"
            left: LogicalExpression[4,60] operator="&&"
              left: Identifier[4,29] name="aaaaaaaaaaaaaaaaaaaaaaaaa"
              right: Identifier[35,60] name="bbbbbbbbbbbbbbbbbbbbbbbbb"
            right: Identifier[66,91] name="ccccccccccccccccccccccccc"
          right: Identifier[97,122] name="ddddddddddddddddddddddddd"
        right: Identifier[128,153] name="eeeeeeeeeeeeeeeeeeeeeeeee"
  body[1]: ExpressionStatement[160,203]
    expression: CallExpression[160,202]
      callee: LogicalExpression[164,198] operator="&&"
        left: LogicalExpression[164,190] operator="&&"
          left: LogicalExpression[164,182] operator="&&"
            left: LogicalExpression[164,174] operator="&&"
              left: Identifier[164,166] name="aa"
              right: Identifier[172,174] name="bb"
            right: Identifier[180,182] name="cc"
          right: Identifier[188,190] name="dd"
        right: Identifier[196,198] name="ee"
  body[2]: ExpressionStatement[205,359]
    expression: CallExpression[205,358]
      callee: BinaryExpression[209,354] operator="+"
        left: BinaryExpression[209,324] operator="+"
          left: BinaryExpression[209,294] operator="+"
            left: BinaryExpression[209,264] operator="+"
              left: Identifier[209,234] name="aaaaaaaaaaaaaaaaaaaaaaaaa"
              right: Identifier[239,264] name="bbbbbbbbbbbbbbbbbbbbbbbbb"
            right: Identifier[269,294] name="ccccccccccccccccccccccccc"
          right: Identifier[299,324] name="ddddddddddddddddddddddddd"
        right: Identifier[329,354] name="eeeeeeeeeeeeeeeeeeeeeeeee"
  body[3]: ExpressionStatement[361,400]
    expression: CallExpression[361,399]
      callee: BinaryExpression[365,395] operator="+"
        left: BinaryExpression[365,388] operator="+"
          left: BinaryExpression[365,381] operator="+"
            left: BinaryExpression[365,374] operator="+"
              left: Identifier[365,367] name="aa"
              right: Identifier[372,374] name="bb"
            right: Identifier[379,381] name="cc"
          right: Identifier[386,388] name="dd"
        right: Identifier[393,395] name="ee"
  body[4]: ExpressionStatement[402,564]
    expression: CallExpression[402,563]
      callee: CallExpression[402,561]
        callee: CallExpression[402,559]
          callee: LogicalExpression[406,555] operator="&&"
            left: LogicalExpression[406,524] operator="&&"
              left: LogicalExpression[406,493] operator="&&"
                left: LogicalExpression[406,462] operator="&&"
                  left: Identifier[406,431] name="aaaaaaaaaaaaaaaaaaaaaaaaa"
                  right: Identifier[437,462] name="bbbbbbbbbbbbbbbbbbbbbbbbb"
                right: Identifier[468,493] name="ccccccccccccccccccccccccc"
              right: Identifier[499,524] name="ddddddddddddddddddddddddd"
            right: Identifier[530,555] name="eeeeeeeeeeeeeeeeeeeeeeeee"
  body[5]: ExpressionStatement[566,1211]
    expression: CallExpression[566,1210]
      callee: CallExpression[566,1047]
        callee: CallExpression[566,884]
          callee: LogicalExpression[570,719] operator="&&"
            left: LogicalExpression[570,688] operator="&&"
              left: LogicalExpression[570,657] operator="&&"
                left: LogicalExpression[570,626] operator="&&"
                  left: Identifier[570,595] name="aaaaaaaaaaaaaaaaaaaaaaaaa"
                  right: Identifier[601,626] name="bbbbbbbbbbbbbbbbbbbbbbbbb"
                right: Identifier[632,657] name="ccccccccccccccccccccccccc"
              right: Identifier[663,688] name="ddddddddddddddddddddddddd"
            right: Identifier[694,719] name="eeeeeeeeeeeeeeeeeeeeeeeee"
          arguments: LogicalExpression[725,882] operator="&&"
            left: LogicalExpression[725,849] operator="&&"
              left: LogicalExpression[725,816] operator="&&"
                left: LogicalExpression[725,783] operator="&&"
                  left: Identifier[725,750] name="aaaaaaaaaaaaaaaaaaaaaaaaa"
                  right: Identifier[758,783] name="bbbbbbbbbbbbbbbbbbbbbbbbb"
                right: Identifier[791,816] name="ccccccccccccccccccccccccc"
              right: Identifier[824,849] name="ddddddddddddddddddddddddd"
            right: Identifier[857,882] name="eeeeeeeeeeeeeeeeeeeeeeeee"
        arguments: LogicalExpression[888,1045] operator="&&"
          left: LogicalExpression[888,1012] operator="&&"
            left: LogicalExpression[888,979] operator="&&"
              left: LogicalExpression[888,946] operator="&&"
                left: Identifier[888,913] name="aaaaaaaaaaaaaaaaaaaaaaaaa"
                right: Identifier[921,946] name="bbbbbbbbbbbbbbbbbbbbbbbbb"
              right: Identifier[954,979] name="ccccccccccccccccccccccccc"
            right: Identifier[987,1012] name="ddddddddddddddddddddddddd"
          right: Identifier[1020,1045] name="eeeeeeeeeeeeeeeeeeeeeeeee"
      arguments: LogicalExpression[1051,1208] operator="&&"
        left: LogicalExpression[1051,1175] operator="&&"
          left: LogicalExpression[1051,1142] operator="&&"
            left: LogicalExpression[1051,1109] operator="&&"
              left: Identifier[1051,1076] name="aaaaaaaaaaaaaaaaaaaaaaaaa"
              right: Identifier[1084,1109] name="bbbbbbbbbbbbbbbbbbbbbbbbb"
            right: Identifier[1117,1142] name="ccccccccccccccccccccccccc"
          right: Identifier[1150,1175] name="ddddddddddddddddddddddddd"
        right: Identifier[1183,1208] name="eeeeeeeeeeeeeeeeeeeeeeeee"
```

## prints {"mode":"beautify"}: code

```
(
    aaaaaaaaaaaaaaaaaaaaaaaaa && bbbbbbbbbbbbbbbbbbbbbbbbb &&
    ccccccccccccccccccccccccc &&
    ddddddddddddddddddddddddd && eeeeeeeeeeeeeeeeeeeeeeeee
  )();

(aa && bb && cc && dd && ee)();

(
    aaaaaaaaaaaaaaaaaaaaaaaaa + bbbbbbbbbbbbbbbbbbbbbbbbb +
    ccccccccccccccccccccccccc +
    ddddddddddddddddddddddddd + eeeeeeeeeeeeeeeeeeeeeeeee
  )();

(aa + bb + cc + dd + ee)();

(
    aaaaaaaaaaaaaaaaaaaaaaaaa && bbbbbbbbbbbbbbbbbbbbbbbbb &&
    ccccccccccccccccccccccccc &&
    ddddddddddddddddddddddddd && eeeeeeeeeeeeeeeeeeeeeeeee
  )()()();

(
    aaaaaaaaaaaaaaaaaaaaaaaaa && bbbbbbbbbbbbbbbbbbbbbbbbb &&
    ccccccccccccccccccccccccc &&
    ddddddddddddddddddddddddd && eeeeeeeeeeeeeeeeeeeeeeeee
  )(
  aaaaaaaaaaaaaaaaaaaaaaaaa && bbbbbbbbbbbbbbbbbbbbbbbbb &&
    ccccccccccccccccccccccccc &&
    ddddddddddddddddddddddddd &&
    eeeeeeeeeeeeeeeeeeeeeeeee
)(
  aaaaaaaaaaaaaaaaaaaaaaaaa && bbbbbbbbbbbbbbbbbbbbbbbbb &&
    ccccccccccccccccccccccccc &&
    ddddddddddddddddddddddddd &&
    eeeeeeeeeeeeeeeeeeeeeeeee
)(
  aaaaaaaaaaaaaaaaaaaaaaaaa && bbbbbbbbbbbbbbbbbbbbbbbbb &&
    ccccccccccccccccccccccccc &&
    ddddddddddddddddddddddddd &&
    eeeeeeeeeeeeeeeeeeeeeeeee
);
```

## prints {"mode":"minify"}: code

```
(aaaaaaaaaaaaaaaaaaaaaaaaa&&bbbbbbbbbbbbbbbbbbbbbbbbb&&ccccccccccccccccccccccccc&&ddddddddddddddddddddddddd&&eeeeeeeeeeeeeeeeeeeeeeeee)();(aa&&bb&&cc&&dd&&ee)();(aaaaaaaaaaaaaaaaaaaaaaaaa+bbbbbbbbbbbbbbbbbbbbbbbbb+ccccccccccccccccccccccccc+ddddddddddddddddddddddddd+eeeeeeeeeeeeeeeeeeeeeeeee)();(aa+bb+cc+dd+ee)();(aaaaaaaaaaaaaaaaaaaaaaaaa&&bbbbbbbbbbbbbbbbbbbbbbbbb&&ccccccccccccccccccccccccc&&ddddddddddddddddddddddddd&&eeeeeeeeeeeeeeeeeeeeeeeee)()()();(aaaaaaaaaaaaaaaaaaaaaaaaa&&bbbbbbbbbbbbbbbbbbbbbbbbb&&ccccccccccccccccccccccccc&&ddddddddddddddddddddddddd&&eeeeeeeeeeeeeeeeeeeeeeeee)(aaaaaaaaaaaaaaaaaaaaaaaaa&&bbbbbbbbbbbbbbbbbbbbbbbbb&&ccccccccccccccccccccccccc&&ddddddddddddddddddddddddd&&eeeeeeeeeeeeeeeeeeeeeeeee)(aaaaaaaaaaaaaaaaaaaaaaaaa&&bbbbbbbbbbbbbbbbbbbbbbbbb&&ccccccccccccccccccccccccc&&ddddddddddddddddddddddddd&&eeeeeeeeeeeeeeeeeeeeeeeee)(aaaaaaaaaaaaaaaaaaaaaaaaa&&bbbbbbbbbbbbbbbbbbbbbbbbb&&ccccccccccccccccccccccccc&&ddddddddddddddddddddddddd&&eeeeeeeeeeeeeeeeeeeeeeeee);
```

## prints {"mode":"copy"}: code

```
(
  aaaaaaaaaaaaaaaaaaaaaaaaa &&
  bbbbbbbbbbbbbbbbbbbbbbbbb &&
  ccccccccccccccccccccccccc &&
  ddddddddddddddddddddddddd &&
  eeeeeeeeeeeeeeeeeeeeeeeee
)();

(
  aa &&
  bb &&
  cc &&
  dd &&
  ee
)();

(
  aaaaaaaaaaaaaaaaaaaaaaaaa +
  bbbbbbbbbbbbbbbbbbbbbbbbb +
  ccccccccccccccccccccccccc +
  ddddddddddddddddddddddddd +
  eeeeeeeeeeeeeeeeeeeeeeeee
)();

(
  aa +
  bb +
  cc +
  dd +
  ee
)();

(
  aaaaaaaaaaaaaaaaaaaaaaaaa &&
  bbbbbbbbbbbbbbbbbbbbbbbbb &&
  ccccccccccccccccccccccccc &&
  ddddddddddddddddddddddddd &&
  eeeeeeeeeeeeeeeeeeeeeeeee
)()()();

(
  aaaaaaaaaaaaaaaaaaaaaaaaa &&
  bbbbbbbbbbbbbbbbbbbbbbbbb &&
  ccccccccccccccccccccccccc &&
  ddddddddddddddddddddddddd &&
  eeeeeeeeeeeeeeeeeeeeeeeee
)(
  aaaaaaaaaaaaaaaaaaaaaaaaa &&
    bbbbbbbbbbbbbbbbbbbbbbbbb &&
    ccccccccccccccccccccccccc &&
    ddddddddddddddddddddddddd &&
    eeeeeeeeeeeeeeeeeeeeeeeee
)(
  aaaaaaaaaaaaaaaaaaaaaaaaa &&
    bbbbbbbbbbbbbbbbbbbbbbbbb &&
    ccccccccccccccccccccccccc &&
    ddddddddddddddddddddddddd &&
    eeeeeeeeeeeeeeeeeeeeeeeee
)(
  aaaaaaaaaaaaaaaaaaaaaaaaa &&
    bbbbbbbbbbbbbbbbbbbbbbbbb &&
    ccccccccccccccccccccccccc &&
    ddddddddddddddddddddddddd &&
    eeeeeeeeeeeeeeeeeeeeeeeee
);

```
