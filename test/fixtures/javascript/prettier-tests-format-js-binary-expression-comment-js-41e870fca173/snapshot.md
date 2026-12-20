## tokenizes: tokens

```
name[0,1] =[2,3] ([4,5] comment[8,20|10,20|8,10]// ([23,24] name[24,28] .[28,29] name[29,35] ([35,36] )[36,37] *[38,39] ([40,41] name[41,47] *[48,49] ([50,51] num[51,52] +/-[53,54] name[55,74] )[74,75] )[75,76] )[76,77] +/-[80,81] ([82,83] name[83,102] *[103,104] name[105,111] )[111,112] )[113,114] +/-[115,116] name[117,123] ;[123,124] name[126,127] +/-[128,129] name[131,132] +/-[133,134] name[136,137] +/-[138,139] comment[140,150|142,150|140,142]// name[152,153] +/-[154,155] name[157,158] ;[158,159] name[161,162] &&[163,165] name[168,204] &&[205,207] name[210,246] &&[247,249] comment[251,261|253,261|251,253]// name[264,300] &&[301,303] name[306,342] name[344,345] ||[346,348] name[351,387] ||[388,390] name[393,429] ||[430,432] comment[434,444|436,444|434,436]// name[447,483] ||[484,486] name[489,525] var[527,530] name[531,532] =[533,534] name[535,536] ([536,537] name[537,570] +/-[571,572] name[573,602] comment[603,607|605,607|603,605]// +/-[608,609] name[610,639] +/-[639,640] name[640,672] )[672,673] ;[673,674] name[676,679] [[679,680] name[683,684] +/-[685,686] name[689,690] +/-[691,692] comment[693,703|695,703|693,695]// name[706,707] +/-[708,709] name[712,715] [[715,716] name[721,722] +/-[723,724] name[729,730] +/-[731,732] name[737,738] +/-[739,740] comment[741,751|743,751|741,743]// name[756,757] +/-[758,759] name[764,765] ][768,769] ][770,771] ;[771,772] !/~[774,775] ([775,776] name[779,780] +/-[781,782] name[785,786] +/-[787,788] comment[789,799|791,799|789,791]// name[802,803] +/-[804,805] !/~[808,809] ([809,810] name[815,816] +/-[817,818] name[823,824] +/-[825,826] name[831,832] +/-[833,834] comment[835,845|837,845|835,837]// name[850,851] +/-[852,853] name[858,859] )[862,863] )[864,865] ;[865,866] const[868,873] name[874,892] =[893,894] name[897,939] comment[940,962|942,960|940,942]/* &&[963,965] comment[968,989|970,987|968,970]/* name[990,1023] &&[1024,1026] comment[1029,1044|1031,1044|1029,1031]// name[1047,1071] ;[1071,1072] const[1074,1079] name[1080,1082] =[1083,1084] name[1085,1086] comment[1087,1108|1089,1106|1087,1089]/* ||[1109,1111] comment[1112,1132|1114,1130|1112,1114]/* name[1133,1134] ;[1134,1135] name[1137,1138] +/-[1139,1140] comment[1143,1147|1145,1145|1143,1145]/* name[1150,1151] .[1151,1152] name[1152,1153] ([1153,1154] )[1154,1155] .[1155,1156] name[1156,1157] ([1157,1158] )[1158,1159] ;[1159,1160] end=1161
```

## parses: tree

```
Program[0,1161] sourceType="module"
  body[0]: ExpressionStatement[0,124]
    expression: AssignmentExpression[0,123] operator="="
      left: Identifier[0,1] name="a"
      right: BinaryExpression[4,123] operator="-"
        left: BinaryExpression[23,112] operator="+"
          left: BinaryExpression[24,76] operator="*"
            left: CallExpression[24,37]
              callee: MemberExpression[24,35]
                object: Identifier[24,28] name="Math"
                property: Identifier[29,35] name="random"
            right: BinaryExpression[41,75] operator="*"
              left: Identifier[41,47] name="yRange"
              right: BinaryExpression[51,74] operator="-"
                left: Literal[51,52] value=1 raw="1"
                right: Identifier[55,74] name="minVerticalFraction"
          right: BinaryExpression[83,111] operator="*"
            left: Identifier[83,102] name="minVerticalFraction"
            right: Identifier[105,111] name="yRange"
        right: Identifier[117,123] name="offset"
  body[1]: ExpressionStatement[126,159]
    expression: BinaryExpression[126,158] operator="+"
      left: BinaryExpression[126,153] operator="+"
        left: BinaryExpression[126,137] operator="+"
          left: BinaryExpression[126,132] operator="+"
            left: Identifier[126,127] name="a"
            right: Identifier[131,132] name="a"
          right: Identifier[136,137] name="a"
        right: Identifier[152,153] name="a"
      right: Identifier[157,158] name="a"
  body[2]: ExpressionStatement[161,342]
    expression: LogicalExpression[161,342] operator="&&"
      left: LogicalExpression[161,300] operator="&&"
        left: LogicalExpression[161,246] operator="&&"
          left: LogicalExpression[161,204] operator="&&"
            left: Identifier[161,162] name="a"
            right: Identifier[168,204] name="longLongLongLongLongLongLongLongLong"
          right: Identifier[210,246] name="longLongLongLongLongLongLongLongLong"
        right: Identifier[264,300] name="longLongLongLongLongLongLongLongLong"
      right: Identifier[306,342] name="longLongLongLongLongLongLongLongLong"
  body[3]: ExpressionStatement[344,525]
    expression: LogicalExpression[344,525] operator="||"
      left: LogicalExpression[344,483] operator="||"
        left: LogicalExpression[344,429] operator="||"
          left: LogicalExpression[344,387] operator="||"
            left: Identifier[344,345] name="a"
            right: Identifier[351,387] name="longLongLongLongLongLongLongLongLong"
          right: Identifier[393,429] name="longLongLongLongLongLongLongLongLong"
        right: Identifier[447,483] name="longLongLongLongLongLongLongLongLong"
      right: Identifier[489,525] name="longLongLongLongLongLongLongLongLong"
  body[4]: VariableDeclaration[527,674] kind="var"
    declarations: VariableDeclarator[531,673]
      id: Identifier[531,532] name="a"
      init: CallExpression[535,673]
        callee: Identifier[535,536] name="x"
        arguments: BinaryExpression[537,672] operator="+"
          left: BinaryExpression[537,639] operator="+"
            left: BinaryExpression[537,602] operator="+"
              left: Identifier[537,570] name="abifornCringerMoshedPerplexSawder"
              right: Identifier[573,602] name="kochabCooieGameOnOboleUnweave"
            right: Identifier[610,639] name="glimseGlyphsHazardNoopsTieTie"
          right: Identifier[640,672] name="bifornCringerMoshedPerplexSawder"
  body[5]: ExpressionStatement[676,772]
    expression: MemberExpression[676,771] computed
      object: Identifier[676,679] name="foo"
      property: BinaryExpression[683,769] operator="+"
        left: BinaryExpression[683,707] operator="+"
          left: BinaryExpression[683,690] operator="+"
            left: Identifier[683,684] name="a"
            right: Identifier[689,690] name="a"
          right: Identifier[706,707] name="a"
        right: MemberExpression[712,769] computed
          object: Identifier[712,715] name="bar"
          property: BinaryExpression[721,765] operator="+"
            left: BinaryExpression[721,757] operator="+"
              left: BinaryExpression[721,738] operator="+"
                left: BinaryExpression[721,730] operator="+"
                  left: Identifier[721,722] name="b"
                  right: Identifier[729,730] name="b"
                right: Identifier[737,738] name="b"
              right: Identifier[756,757] name="b"
            right: Identifier[764,765] name="b"
  body[6]: ExpressionStatement[774,866]
    expression: UnaryExpression[774,865] prefix operator="!"
      argument: BinaryExpression[779,863] operator="+"
        left: BinaryExpression[779,803] operator="+"
          left: BinaryExpression[779,786] operator="+"
            left: Identifier[779,780] name="a"
            right: Identifier[785,786] name="a"
          right: Identifier[802,803] name="a"
        right: UnaryExpression[808,863] prefix operator="!"
          argument: BinaryExpression[815,859] operator="+"
            left: BinaryExpression[815,851] operator="+"
              left: BinaryExpression[815,832] operator="+"
                left: BinaryExpression[815,824] operator="+"
                  left: Identifier[815,816] name="b"
                  right: Identifier[823,824] name="b"
                right: Identifier[831,832] name="b"
              right: Identifier[850,851] name="b"
            right: Identifier[858,859] name="b"
  body[7]: VariableDeclaration[868,1072] kind="const"
    declarations: VariableDeclarator[874,1071]
      id: Identifier[874,892] name="logical_expression"
      init: LogicalExpression[897,1071] operator="&&"
        left: LogicalExpression[897,1023] operator="&&"
          left: Identifier[897,939] name="aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
          right: Identifier[990,1023] name="bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"
        right: Identifier[1047,1071] name="cccccccccccccccccccccccc"
  body[8]: VariableDeclaration[1074,1135] kind="const"
    declarations: VariableDeclarator[1080,1134]
      id: Identifier[1080,1082] name="bc"
      init: LogicalExpression[1085,1134] operator="||"
        left: Identifier[1085,1086] name="a"
        right: Identifier[1133,1134] name="b"
  body[9]: ExpressionStatement[1137,1160]
    expression: BinaryExpression[1137,1159] operator="+"
      left: Identifier[1137,1138] name="a"
      right: CallExpression[1150,1159]
        callee: MemberExpression[1150,1157]
          object: CallExpression[1150,1155]
            callee: MemberExpression[1150,1153]
              object: Identifier[1150,1151] name="a"
              property: Identifier[1152,1153] name="a"
          property: Identifier[1156,1157] name="a"
```

## prints {"mode":"beautify"}: code

```
a =
  Math.random() * (yRange * (1 - minVerticalFraction)) +
    minVerticalFraction * yRange -
  offset;

a + a + a + a + a;

a && longLongLongLongLongLongLongLongLong &&
  longLongLongLongLongLongLongLongLong &&
  longLongLongLongLongLongLongLongLong &&
  longLongLongLongLongLongLongLongLong;

a || longLongLongLongLongLongLongLongLong ||
  longLongLongLongLongLongLongLongLong ||
  longLongLongLongLongLongLongLongLong ||
  longLongLongLongLongLongLongLongLong;

var a =
  x(
    abifornCringerMoshedPerplexSawder + kochabCooieGameOnOboleUnweave +
      glimseGlyphsHazardNoopsTieTie +
      bifornCringerMoshedPerplexSawder
  );

foo[a + a + a + bar[b + b + b + b + b]];

!(a + a + a + !(b + b + b + b + b));

const logical_expression =
  aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa &&
  bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb &&
  cccccccccccccccccccccccc;

const bc = a || b;

a + a.a().a();
```

## prints {"mode":"minify"}: code

```
a=Math.random()*(yRange*(1-minVerticalFraction))+minVerticalFraction*yRange-offset;a+a+a+a+a;a&&longLongLongLongLongLongLongLongLong&&longLongLongLongLongLongLongLongLong&&longLongLongLongLongLongLongLongLong&&longLongLongLongLongLongLongLongLong;a||longLongLongLongLongLongLongLongLong||longLongLongLongLongLongLongLongLong||longLongLongLongLongLongLongLongLong||longLongLongLongLongLongLongLongLong;var a=x(abifornCringerMoshedPerplexSawder+kochabCooieGameOnOboleUnweave+glimseGlyphsHazardNoopsTieTie+bifornCringerMoshedPerplexSawder);foo[a+a+a+bar[b+b+b+b+b]];!(a+a+a+!(b+b+b+b+b));const logical_expression=aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa&&bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb&&cccccccccccccccccccccccc;const bc=a||b;a+a.a().a();
```

## prints {"mode":"copy"}: code

```
a = (
  // Comment 1
  (Math.random() * (yRange * (1 - minVerticalFraction)))
  + (minVerticalFraction * yRange)
) - offset;

a +
 a +
 a + // comment
 a +
 a;

a &&
  longLongLongLongLongLongLongLongLong &&
  longLongLongLongLongLongLongLongLong &&  // comment
  longLongLongLongLongLongLongLongLong &&
  longLongLongLongLongLongLongLongLong

a ||
  longLongLongLongLongLongLongLongLong ||
  longLongLongLongLongLongLongLongLong ||  // comment
  longLongLongLongLongLongLongLongLong ||
  longLongLongLongLongLongLongLongLong

var a = x(abifornCringerMoshedPerplexSawder
+ kochabCooieGameOnOboleUnweave // f
+ glimseGlyphsHazardNoopsTieTie+bifornCringerMoshedPerplexSawder);

foo[
  a +
  a + // comment
  a +
  bar[
    b +
    b +
    b + // comment
    b +
    b
  ]
];

!(
  a +
  a + // comment
  a +
  !(
    b +
    b +
    b + // comment
    b +
    b
  )
);

const logical_expression =
  aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa /* trailing comment */ &&
  /* leading comment */ bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb &&
  // line comment
  cccccccccccccccccccccccc;

const bc = a /* internal before */ || /* internal after */ b;

a +
  /**/
  a.a().a();

```
