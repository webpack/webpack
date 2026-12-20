## tokenizes: tokens

```
comment[0,39|2,39|0,2]// ([40,41] name[41,44] &&[45,47] name[48,51] )[51,52] &&[53,55] name[56,59] ;[59,60] name[61,64] &&[65,67] ([68,69] name[69,72] &&[73,75] name[76,79] )[79,80] ;[80,81] name[82,85] &&[86,88] ([89,90] ([90,91] name[91,94] &&[95,97] name[98,101] )[101,102] &&[103,105] name[106,109] )[109,110] ;[110,111] name[112,115] &&[116,118] ([119,120] name[120,123] &&[124,126] ([127,128] name[128,131] &&[132,134] name[135,138] )[138,139] )[139,140] ;[140,141] name[142,145] &&[146,148] ([149,150] name[150,153] &&[154,156] ([157,158] ([158,159] name[159,162] &&[163,165] name[166,169] )[169,170] &&[171,173] name[174,177] )[177,178] )[178,179] ;[179,180] name[181,184] &&[185,187] ([188,189] name[189,192] &&[193,195] ([196,197] name[197,200] &&[201,203] ([204,205] name[205,208] &&[209,211] name[212,215] )[215,216] )[216,217] )[217,218] ;[218,219] ([221,222] name[222,225] ||[226,228] name[229,232] )[232,233] ||[234,236] name[237,240] ;[240,241] name[242,245] ||[246,248] ([249,250] name[250,253] ||[254,256] name[257,260] )[260,261] ;[261,262] name[263,266] ||[267,269] ([270,271] ([271,272] name[272,275] ||[276,278] name[279,282] )[282,283] ||[284,286] name[287,290] )[290,291] ;[291,292] name[293,296] ||[297,299] ([300,301] name[301,304] ||[305,307] ([308,309] name[309,312] ||[313,315] name[316,319] )[319,320] )[320,321] ;[321,322] name[323,326] ||[327,329] ([330,331] name[331,334] ||[335,337] ([338,339] ([339,340] name[340,343] ||[344,346] name[347,350] )[350,351] ||[352,354] name[355,358] )[358,359] )[359,360] ;[360,361] name[362,365] ||[366,368] ([369,370] name[370,373] ||[374,376] ([377,378] name[378,381] ||[382,384] ([385,386] name[386,389] ||[390,392] name[393,396] )[396,397] )[397,398] )[398,399] ;[399,400] ([402,403] name[403,406] ??[407,409] name[410,413] )[413,414] ??[415,417] name[418,421] ;[421,422] name[423,426] ??[427,429] ([430,431] name[431,434] ??[435,437] name[438,441] )[441,442] ;[442,443] name[444,447] ??[448,450] ([451,452] ([452,453] name[453,456] ??[457,459] name[460,463] )[463,464] ??[465,467] name[468,471] )[471,472] ;[472,473] name[474,477] ??[478,480] ([481,482] name[482,485] ??[486,488] ([489,490] name[490,493] ??[494,496] name[497,500] )[500,501] )[501,502] ;[502,503] name[504,507] ??[508,510] ([511,512] name[512,515] ??[516,518] ([519,520] ([520,521] name[521,524] ??[525,527] name[528,531] )[531,532] ??[533,535] name[536,539] )[539,540] )[540,541] ;[541,542] name[543,546] ??[547,549] ([550,551] name[551,554] ??[555,557] ([558,559] name[559,562] ??[563,565] ([566,567] name[567,570] ??[571,573] name[574,577] )[577,578] )[578,579] )[579,580] ;[580,581] comment[583,636|585,636|583,585]// ([637,638] name[638,641] &&[642,644] name[645,648] )[648,649] ||[650,652] name[653,656] ;[656,657] ([658,659] name[659,662] ||[663,665] name[666,669] )[669,670] &&[671,673] name[674,677] ;[677,678] name[680,683] &&[684,686] ([687,688] name[688,691] ||[692,694] name[695,698] )[698,699] ;[699,700] name[701,704] ||[705,707] ([708,709] name[709,712] &&[713,715] name[716,719] )[719,720] ;[720,721] comment[723,776|725,776|723,725]// name[777,780] &&[781,783] name[784,787] ||[788,790] name[791,794] ;[794,795] name[796,799] ||[800,802] name[803,806] &&[807,809] name[810,813] ;[813,814] end=815
```

## parses: tree

```
Program[0,815] sourceType="module"
  body[0]: ExpressionStatement[40,60]
    expression: LogicalExpression[40,59] operator="&&"
      left: LogicalExpression[41,51] operator="&&"
        left: Identifier[41,44] name="foo"
        right: Identifier[48,51] name="bar"
      right: Identifier[56,59] name="baz"
  body[1]: ExpressionStatement[61,81]
    expression: LogicalExpression[61,80] operator="&&"
      left: Identifier[61,64] name="foo"
      right: LogicalExpression[69,79] operator="&&"
        left: Identifier[69,72] name="bar"
        right: Identifier[76,79] name="baz"
  body[2]: ExpressionStatement[82,111]
    expression: LogicalExpression[82,110] operator="&&"
      left: Identifier[82,85] name="foo"
      right: LogicalExpression[90,109] operator="&&"
        left: LogicalExpression[91,101] operator="&&"
          left: Identifier[91,94] name="bar"
          right: Identifier[98,101] name="baz"
        right: Identifier[106,109] name="qux"
  body[3]: ExpressionStatement[112,141]
    expression: LogicalExpression[112,140] operator="&&"
      left: Identifier[112,115] name="foo"
      right: LogicalExpression[120,139] operator="&&"
        left: Identifier[120,123] name="bar"
        right: LogicalExpression[128,138] operator="&&"
          left: Identifier[128,131] name="baz"
          right: Identifier[135,138] name="qux"
  body[4]: ExpressionStatement[142,180]
    expression: LogicalExpression[142,179] operator="&&"
      left: Identifier[142,145] name="foo"
      right: LogicalExpression[150,178] operator="&&"
        left: Identifier[150,153] name="bar"
        right: LogicalExpression[158,177] operator="&&"
          left: LogicalExpression[159,169] operator="&&"
            left: Identifier[159,162] name="baz"
            right: Identifier[166,169] name="qux"
          right: Identifier[174,177] name="xyz"
  body[5]: ExpressionStatement[181,219]
    expression: LogicalExpression[181,218] operator="&&"
      left: Identifier[181,184] name="foo"
      right: LogicalExpression[189,217] operator="&&"
        left: Identifier[189,192] name="bar"
        right: LogicalExpression[197,216] operator="&&"
          left: Identifier[197,200] name="baz"
          right: LogicalExpression[205,215] operator="&&"
            left: Identifier[205,208] name="qux"
            right: Identifier[212,215] name="xyz"
  body[6]: ExpressionStatement[221,241]
    expression: LogicalExpression[221,240] operator="||"
      left: LogicalExpression[222,232] operator="||"
        left: Identifier[222,225] name="foo"
        right: Identifier[229,232] name="bar"
      right: Identifier[237,240] name="baz"
  body[7]: ExpressionStatement[242,262]
    expression: LogicalExpression[242,261] operator="||"
      left: Identifier[242,245] name="foo"
      right: LogicalExpression[250,260] operator="||"
        left: Identifier[250,253] name="bar"
        right: Identifier[257,260] name="baz"
  body[8]: ExpressionStatement[263,292]
    expression: LogicalExpression[263,291] operator="||"
      left: Identifier[263,266] name="foo"
      right: LogicalExpression[271,290] operator="||"
        left: LogicalExpression[272,282] operator="||"
          left: Identifier[272,275] name="bar"
          right: Identifier[279,282] name="baz"
        right: Identifier[287,290] name="qux"
  body[9]: ExpressionStatement[293,322]
    expression: LogicalExpression[293,321] operator="||"
      left: Identifier[293,296] name="foo"
      right: LogicalExpression[301,320] operator="||"
        left: Identifier[301,304] name="bar"
        right: LogicalExpression[309,319] operator="||"
          left: Identifier[309,312] name="baz"
          right: Identifier[316,319] name="qux"
  body[10]: ExpressionStatement[323,361]
    expression: LogicalExpression[323,360] operator="||"
      left: Identifier[323,326] name="foo"
      right: LogicalExpression[331,359] operator="||"
        left: Identifier[331,334] name="bar"
        right: LogicalExpression[339,358] operator="||"
          left: LogicalExpression[340,350] operator="||"
            left: Identifier[340,343] name="baz"
            right: Identifier[347,350] name="qux"
          right: Identifier[355,358] name="xyz"
  body[11]: ExpressionStatement[362,400]
    expression: LogicalExpression[362,399] operator="||"
      left: Identifier[362,365] name="foo"
      right: LogicalExpression[370,398] operator="||"
        left: Identifier[370,373] name="bar"
        right: LogicalExpression[378,397] operator="||"
          left: Identifier[378,381] name="baz"
          right: LogicalExpression[386,396] operator="||"
            left: Identifier[386,389] name="qux"
            right: Identifier[393,396] name="xyz"
  body[12]: ExpressionStatement[402,422]
    expression: LogicalExpression[402,421] operator="??"
      left: LogicalExpression[403,413] operator="??"
        left: Identifier[403,406] name="foo"
        right: Identifier[410,413] name="bar"
      right: Identifier[418,421] name="baz"
  body[13]: ExpressionStatement[423,443]
    expression: LogicalExpression[423,442] operator="??"
      left: Identifier[423,426] name="foo"
      right: LogicalExpression[431,441] operator="??"
        left: Identifier[431,434] name="bar"
        right: Identifier[438,441] name="baz"
  body[14]: ExpressionStatement[444,473]
    expression: LogicalExpression[444,472] operator="??"
      left: Identifier[444,447] name="foo"
      right: LogicalExpression[452,471] operator="??"
        left: LogicalExpression[453,463] operator="??"
          left: Identifier[453,456] name="bar"
          right: Identifier[460,463] name="baz"
        right: Identifier[468,471] name="qux"
  body[15]: ExpressionStatement[474,503]
    expression: LogicalExpression[474,502] operator="??"
      left: Identifier[474,477] name="foo"
      right: LogicalExpression[482,501] operator="??"
        left: Identifier[482,485] name="bar"
        right: LogicalExpression[490,500] operator="??"
          left: Identifier[490,493] name="baz"
          right: Identifier[497,500] name="qux"
  body[16]: ExpressionStatement[504,542]
    expression: LogicalExpression[504,541] operator="??"
      left: Identifier[504,507] name="foo"
      right: LogicalExpression[512,540] operator="??"
        left: Identifier[512,515] name="bar"
        right: LogicalExpression[520,539] operator="??"
          left: LogicalExpression[521,531] operator="??"
            left: Identifier[521,524] name="baz"
            right: Identifier[528,531] name="qux"
          right: Identifier[536,539] name="xyz"
  body[17]: ExpressionStatement[543,581]
    expression: LogicalExpression[543,580] operator="??"
      left: Identifier[543,546] name="foo"
      right: LogicalExpression[551,579] operator="??"
        left: Identifier[551,554] name="bar"
        right: LogicalExpression[559,578] operator="??"
          left: Identifier[559,562] name="baz"
          right: LogicalExpression[567,577] operator="??"
            left: Identifier[567,570] name="qux"
            right: Identifier[574,577] name="xyz"
  body[18]: ExpressionStatement[637,657]
    expression: LogicalExpression[637,656] operator="||"
      left: LogicalExpression[638,648] operator="&&"
        left: Identifier[638,641] name="foo"
        right: Identifier[645,648] name="bar"
      right: Identifier[653,656] name="baz"
  body[19]: ExpressionStatement[658,678]
    expression: LogicalExpression[658,677] operator="&&"
      left: LogicalExpression[659,669] operator="||"
        left: Identifier[659,662] name="foo"
        right: Identifier[666,669] name="bar"
      right: Identifier[674,677] name="baz"
  body[20]: ExpressionStatement[680,700]
    expression: LogicalExpression[680,699] operator="&&"
      left: Identifier[680,683] name="foo"
      right: LogicalExpression[688,698] operator="||"
        left: Identifier[688,691] name="bar"
        right: Identifier[695,698] name="baz"
  body[21]: ExpressionStatement[701,721]
    expression: LogicalExpression[701,720] operator="||"
      left: Identifier[701,704] name="foo"
      right: LogicalExpression[709,719] operator="&&"
        left: Identifier[709,712] name="bar"
        right: Identifier[716,719] name="baz"
  body[22]: ExpressionStatement[777,795]
    expression: LogicalExpression[777,794] operator="||"
      left: LogicalExpression[777,787] operator="&&"
        left: Identifier[777,780] name="foo"
        right: Identifier[784,787] name="bar"
      right: Identifier[791,794] name="baz"
  body[23]: ExpressionStatement[796,814]
    expression: LogicalExpression[796,813] operator="||"
      left: Identifier[796,799] name="foo"
      right: LogicalExpression[803,813] operator="&&"
        left: Identifier[803,806] name="bar"
        right: Identifier[810,813] name="baz"
```

## prints {"mode":"beautify"}: code

```
foo && bar && baz;
foo && (bar && baz);
foo && (bar && baz && qux);
foo && (bar && (baz && qux));
foo && (bar && (baz && qux && xyz));
foo && (bar && (baz && (qux && xyz)));

foo || bar || baz;
foo || (bar || baz);
foo || (bar || baz || qux);
foo || (bar || (baz || qux));
foo || (bar || (baz || qux || xyz));
foo || (bar || (baz || (qux || xyz)));

foo ?? bar ?? baz;
foo ?? (bar ?? baz);
foo ?? (bar ?? baz ?? qux);
foo ?? (bar ?? (baz ?? qux));
foo ?? (bar ?? (baz ?? qux ?? xyz));
foo ?? (bar ?? (baz ?? (qux ?? xyz)));
foo && bar || baz;
(foo || bar) && baz;

foo && (bar || baz);
foo || bar && baz;
foo && bar || baz;
foo || bar && baz;
```

## prints {"mode":"minify"}: code

```
foo&&bar&&baz;foo&&(bar&&baz);foo&&(bar&&baz&&qux);foo&&(bar&&(baz&&qux));foo&&(bar&&(baz&&qux&&xyz));foo&&(bar&&(baz&&(qux&&xyz)));foo||bar||baz;foo||(bar||baz);foo||(bar||baz||qux);foo||(bar||(baz||qux));foo||(bar||(baz||qux||xyz));foo||(bar||(baz||(qux||xyz)));foo??bar??baz;foo??(bar??baz);foo??(bar??baz??qux);foo??(bar??(baz??qux));foo??(bar??(baz??qux??xyz));foo??(bar??(baz??(qux??xyz)));foo&&bar||baz;(foo||bar)&&baz;foo&&(bar||baz);foo||bar&&baz;foo&&bar||baz;foo||bar&&baz;
```

## prints {"mode":"copy"}: code

```
// Same operators do not require parens
(foo && bar) && baz;
foo && (bar && baz);
foo && ((bar && baz) && qux);
foo && (bar && (baz && qux));
foo && (bar && ((baz && qux) && xyz));
foo && (bar && (baz && (qux && xyz)));

(foo || bar) || baz;
foo || (bar || baz);
foo || ((bar || baz) || qux);
foo || (bar || (baz || qux));
foo || (bar || ((baz || qux) || xyz));
foo || (bar || (baz || (qux || xyz)));

(foo ?? bar) ?? baz;
foo ?? (bar ?? baz);
foo ?? ((bar ?? baz) ?? qux);
foo ?? (bar ?? (baz ?? qux));
foo ?? (bar ?? ((baz ?? qux) ?? xyz));
foo ?? (bar ?? (baz ?? (qux ?? xyz)));

// Explicitly parenthesized && and || requires parens
(foo && bar) || baz;
(foo || bar) && baz;

foo && (bar || baz);
foo || (bar && baz);

// Implicitly parenthesized && and || requires parens
foo && bar || baz;
foo || bar && baz;

```
