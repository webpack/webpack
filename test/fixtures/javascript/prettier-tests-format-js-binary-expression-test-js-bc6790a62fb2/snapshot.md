## tokenizes: tokens

```
comment[0,69|2,69|0,2]// comment[70,105|72,105|70,72]// const[107,112] name[113,114] =[115,116] name[117,129] +/-[130,131] name[132,144] +/-[145,146] name[147,159] ;[159,160] const[161,166] name[167,169] =[170,171] name[172,184] +/-[185,186] name[187,199] +/-[200,201] name[202,214] +/-[215,216] name[217,229] +/-[230,231] name[232,244] +/-[245,246] name[247,259] ;[259,260] const[261,266] name[267,269] =[270,271] name[272,284] +/-[285,286] name[287,299] *[300,301] name[302,314] +/-[315,316] name[317,329] +/-[330,331] name[332,344] +/-[345,346] name[347,359] ;[359,360] const[361,366] name[367,369] =[370,371] name[372,384] +/-[385,386] name[387,399] *[400,401] name[402,414] *[415,416] name[417,429] /[430,431] name[432,444] +/-[445,446] name[447,459] ;[459,460] const[462,467] name[468,470] =[471,472] name[473,485] &&[486,488] name[489,501] &&[502,504] name[505,517] &&[518,520] name[521,533] &&[534,536] name[537,549] &&[550,552] name[553,565] ;[565,566] const[567,572] name[573,575] =[576,577] name[578,590] &&[591,593] name[594,606] ||[607,609] name[610,622] &&[623,625] name[626,638] ||[639,641] name[642,654] &&[655,657] name[658,670] ;[670,671] const[672,677] name[678,680] =[681,682] name[683,723] ||[724,726] name[727,767] ||[768,770] {[771,772] }[772,773] ;[773,774] const[775,780] name[781,783] =[784,785] name[786,826] ||[827,829] name[830,870] ||[871,873] [[874,875] ][875,876] ;[876,877] const[878,883] name[884,886] =[887,888] name[889,893] ([893,894] name[894,934] ,[934,935] name[936,976] )[976,977] ||[978,980] [[981,982] ][982,983] ;[983,984] const[986,991] name[992,994] =[995,996] name[997,1009] *[1010,1011] name[1012,1019] &&[1020,1022] name[1023,1035] <</>>/>>>[1036,1038] num[1039,1040] &&[1041,1043] name[1044,1056] +/-[1057,1058] name[1059,1071] ;[1071,1072] const[1074,1079] name[1080,1083] =[1084,1085] name[1086,1098] </>/<=/>=[1099,1100] name[1101,1108] &&[1109,1111] name[1112,1124] ==/!=/===/!==[1125,1128] num[1129,1130] +/-[1131,1132] name[1133,1145] *[1146,1147] name[1148,1160] ;[1160,1161] name[1163,1166] ([1166,1167] name[1167,1170] .[1170,1171] name[1171,1179] *[1180,1181] new[1182,1185] name[1186,1191] ([1191,1192] )[1192,1193] &&[1194,1196] name[1197,1200] instanceof[1201,1211] name[1212,1217] &&[1218,1220] name[1221,1233] ?[1234,1235] name[1236,1242] +/-[1243,1244] num[1245,1246] :[1247,1248] false[1249,1254] )[1254,1255] ;[1255,1256] end=1257
```

## parses: tree

```
Program[0,1257] sourceType="module"
  body[0]: VariableDeclaration[107,160] kind="const"
    declarations: VariableDeclarator[113,159]
      id: Identifier[113,114] name="x"
      init: BinaryExpression[117,159] operator="+"
        left: BinaryExpression[117,144] operator="+"
          left: Identifier[117,129] name="longVariable"
          right: Identifier[132,144] name="longVariable"
        right: Identifier[147,159] name="longVariable"
  body[1]: VariableDeclaration[161,260] kind="const"
    declarations: VariableDeclarator[167,259]
      id: Identifier[167,169] name="x1"
      init: BinaryExpression[172,259] operator="+"
        left: BinaryExpression[172,244] operator="-"
          left: BinaryExpression[172,229] operator="+"
            left: BinaryExpression[172,214] operator="+"
              left: BinaryExpression[172,199] operator="+"
                left: Identifier[172,184] name="longVariable"
                right: Identifier[187,199] name="longVariable"
              right: Identifier[202,214] name="longVariable"
            right: Identifier[217,229] name="longVariable"
          right: Identifier[232,244] name="longVariable"
        right: Identifier[247,259] name="longVariable"
  body[2]: VariableDeclaration[261,360] kind="const"
    declarations: VariableDeclarator[267,359]
      id: Identifier[267,269] name="x2"
      init: BinaryExpression[272,359] operator="+"
        left: BinaryExpression[272,344] operator="-"
          left: BinaryExpression[272,329] operator="+"
            left: BinaryExpression[272,314] operator="+"
              left: Identifier[272,284] name="longVariable"
              right: BinaryExpression[287,314] operator="*"
                left: Identifier[287,299] name="longVariable"
                right: Identifier[302,314] name="longVariable"
            right: Identifier[317,329] name="longVariable"
          right: Identifier[332,344] name="longVariable"
        right: Identifier[347,359] name="longVariable"
  body[3]: VariableDeclaration[361,460] kind="const"
    declarations: VariableDeclarator[367,459]
      id: Identifier[367,369] name="x3"
      init: BinaryExpression[372,459] operator="+"
        left: BinaryExpression[372,444] operator="+"
          left: Identifier[372,384] name="longVariable"
          right: BinaryExpression[387,444] operator="/"
            left: BinaryExpression[387,429] operator="*"
              left: BinaryExpression[387,414] operator="*"
                left: Identifier[387,399] name="longVariable"
                right: Identifier[402,414] name="longVariable"
              right: Identifier[417,429] name="longVariable"
            right: Identifier[432,444] name="longVariable"
        right: Identifier[447,459] name="longVariable"
  body[4]: VariableDeclaration[462,566] kind="const"
    declarations: VariableDeclarator[468,565]
      id: Identifier[468,470] name="x4"
      init: LogicalExpression[473,565] operator="&&"
        left: LogicalExpression[473,549] operator="&&"
          left: LogicalExpression[473,533] operator="&&"
            left: LogicalExpression[473,517] operator="&&"
              left: LogicalExpression[473,501] operator="&&"
                left: Identifier[473,485] name="longVariable"
                right: Identifier[489,501] name="longVariable"
              right: Identifier[505,517] name="longVariable"
            right: Identifier[521,533] name="longVariable"
          right: Identifier[537,549] name="longVariable"
        right: Identifier[553,565] name="longVariable"
  body[5]: VariableDeclaration[567,671] kind="const"
    declarations: VariableDeclarator[573,670]
      id: Identifier[573,575] name="x5"
      init: LogicalExpression[578,670] operator="||"
        left: LogicalExpression[578,638] operator="||"
          left: LogicalExpression[578,606] operator="&&"
            left: Identifier[578,590] name="longVariable"
            right: Identifier[594,606] name="longVariable"
          right: LogicalExpression[610,638] operator="&&"
            left: Identifier[610,622] name="longVariable"
            right: Identifier[626,638] name="longVariable"
        right: LogicalExpression[642,670] operator="&&"
          left: Identifier[642,654] name="longVariable"
          right: Identifier[658,670] name="longVariable"
  body[6]: VariableDeclaration[672,774] kind="const"
    declarations: VariableDeclarator[678,773]
      id: Identifier[678,680] name="x6"
      init: LogicalExpression[683,773] operator="||"
        left: LogicalExpression[683,767] operator="||"
          left: Identifier[683,723] name="firstItemWithAVeryLongNameThatKeepsGoing"
          right: Identifier[727,767] name="firstItemWithAVeryLongNameThatKeepsGoing"
        right: ObjectExpression[771,773]
  body[7]: VariableDeclaration[775,877] kind="const"
    declarations: VariableDeclarator[781,876]
      id: Identifier[781,783] name="x7"
      init: LogicalExpression[786,876] operator="||"
        left: LogicalExpression[786,870] operator="||"
          left: Identifier[786,826] name="firstItemWithAVeryLongNameThatKeepsGoing"
          right: Identifier[830,870] name="firstItemWithAVeryLongNameThatKeepsGoing"
        right: ArrayExpression[874,876]
  body[8]: VariableDeclaration[878,984] kind="const"
    declarations: VariableDeclarator[884,983]
      id: Identifier[884,886] name="x8"
      init: LogicalExpression[889,983] operator="||"
        left: CallExpression[889,977]
          callee: Identifier[889,893] name="call"
          arguments[0]: Identifier[894,934] name="firstItemWithAVeryLongNameThatKeepsGoing"
          arguments[1]: Identifier[936,976] name="firstItemWithAVeryLongNameThatKeepsGoing"
        right: ArrayExpression[981,983]
  body[9]: VariableDeclaration[986,1072] kind="const"
    declarations: VariableDeclarator[992,1071]
      id: Identifier[992,994] name="x9"
      init: LogicalExpression[997,1071] operator="&&"
        left: LogicalExpression[997,1040] operator="&&"
          left: BinaryExpression[997,1019] operator="*"
            left: Identifier[997,1009] name="longVariable"
            right: Identifier[1012,1019] name="longint"
          right: BinaryExpression[1023,1040] operator=">>"
            left: Identifier[1023,1035] name="longVariable"
            right: Literal[1039,1040] value=0 raw="0"
        right: BinaryExpression[1044,1071] operator="+"
          left: Identifier[1044,1056] name="longVariable"
          right: Identifier[1059,1071] name="longVariable"
  body[10]: VariableDeclaration[1074,1161] kind="const"
    declarations: VariableDeclarator[1080,1160]
      id: Identifier[1080,1083] name="x10"
      init: LogicalExpression[1086,1160] operator="&&"
        left: BinaryExpression[1086,1108] operator=">"
          left: Identifier[1086,1098] name="longVariable"
          right: Identifier[1101,1108] name="longint"
        right: BinaryExpression[1112,1160] operator="==="
          left: Identifier[1112,1124] name="longVariable"
          right: BinaryExpression[1129,1160] operator="+"
            left: Literal[1129,1130] value=0 raw="0"
            right: BinaryExpression[1133,1160] operator="*"
              left: Identifier[1133,1145] name="longVariable"
              right: Identifier[1148,1160] name="longVariable"
  body[11]: ExpressionStatement[1163,1256]
    expression: CallExpression[1163,1255]
      callee: Identifier[1163,1166] name="foo"
      arguments: ConditionalExpression[1167,1254]
        test: LogicalExpression[1167,1233] operator="&&"
          left: LogicalExpression[1167,1217] operator="&&"
            left: BinaryExpression[1167,1193] operator="*"
              left: MemberExpression[1167,1179]
                object: Identifier[1167,1170] name="obj"
                property: Identifier[1171,1179] name="property"
              right: NewExpression[1182,1193]
                callee: Identifier[1186,1191] name="Class"
            right: BinaryExpression[1197,1217] operator="instanceof"
              left: Identifier[1197,1200] name="obj"
              right: Identifier[1212,1217] name="Class"
          right: Identifier[1221,1233] name="longVariable"
        consequent: BinaryExpression[1236,1246] operator="+"
          left: Identifier[1236,1242] name="number"
          right: Literal[1245,1246] value=5 raw="5"
        alternate: Literal[1249,1254] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
const x = longVariable + longVariable + longVariable;
const x1 =
  longVariable + longVariable + longVariable + longVariable - longVariable +
  longVariable;
const x2 =
  longVariable + longVariable * longVariable + longVariable - longVariable +
  longVariable;
const x3 =
  longVariable + longVariable * longVariable * longVariable / longVariable +
  longVariable;

const x4 =
  longVariable && longVariable && longVariable && longVariable &&
  longVariable &&
  longVariable;
const x5 =
  longVariable && longVariable || longVariable && longVariable ||
  longVariable && longVariable;
const x6 =
  firstItemWithAVeryLongNameThatKeepsGoing ||
  firstItemWithAVeryLongNameThatKeepsGoing ||
  {};
const x7 =
  firstItemWithAVeryLongNameThatKeepsGoing ||
  firstItemWithAVeryLongNameThatKeepsGoing ||
  [];
const x8 =
  call(
    firstItemWithAVeryLongNameThatKeepsGoing,
    firstItemWithAVeryLongNameThatKeepsGoing
  ) ||
  [];

const x9 =
  longVariable * longint && longVariable >> 0 && longVariable + longVariable;

const x10 =
  longVariable > longint && longVariable === 0 + longVariable * longVariable;

foo(
  obj.property * new Class() && obj instanceof Class && longVariable ? number +
    5 : false
);
```

## prints {"mode":"minify"}: code

```
const x=longVariable+longVariable+longVariable;const x1=longVariable+longVariable+longVariable+longVariable-longVariable+longVariable;const x2=longVariable+longVariable*longVariable+longVariable-longVariable+longVariable;const x3=longVariable+longVariable*longVariable*longVariable/longVariable+longVariable;const x4=longVariable&&longVariable&&longVariable&&longVariable&&longVariable&&longVariable;const x5=longVariable&&longVariable||longVariable&&longVariable||longVariable&&longVariable;const x6=firstItemWithAVeryLongNameThatKeepsGoing||firstItemWithAVeryLongNameThatKeepsGoing||{};const x7=firstItemWithAVeryLongNameThatKeepsGoing||firstItemWithAVeryLongNameThatKeepsGoing||[];const x8=call(firstItemWithAVeryLongNameThatKeepsGoing,firstItemWithAVeryLongNameThatKeepsGoing)||[];const x9=longVariable*longint&&longVariable>>0&&longVariable+longVariable;const x10=longVariable>longint&&longVariable===0+longVariable*longVariable;foo(obj.property*new Class&&obj instanceof Class&&longVariable?number+5:false);
```

## prints {"mode":"copy"}: code

```
// It should always break the highest precedence operators first, and
// break them all at the same time.

const x = longVariable + longVariable + longVariable;
const x1 = longVariable + longVariable + longVariable + longVariable - longVariable + longVariable;
const x2 = longVariable + longVariable * longVariable + longVariable - longVariable + longVariable;
const x3 = longVariable + longVariable * longVariable * longVariable / longVariable + longVariable;

const x4 = longVariable && longVariable && longVariable && longVariable && longVariable && longVariable;
const x5 = longVariable && longVariable || longVariable && longVariable || longVariable && longVariable;
const x6 = firstItemWithAVeryLongNameThatKeepsGoing || firstItemWithAVeryLongNameThatKeepsGoing || {};
const x7 = firstItemWithAVeryLongNameThatKeepsGoing || firstItemWithAVeryLongNameThatKeepsGoing || [];
const x8 = call(firstItemWithAVeryLongNameThatKeepsGoing, firstItemWithAVeryLongNameThatKeepsGoing) || [];

const x9 = longVariable * longint && longVariable >> 0 && longVariable + longVariable;

const x10 = longVariable > longint && longVariable === 0 + longVariable * longVariable;

foo(obj.property * new Class() && obj instanceof Class && longVariable ? number + 5 : false);

```
