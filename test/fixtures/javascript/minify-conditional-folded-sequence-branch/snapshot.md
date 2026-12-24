## tokenizes: tokens

```
comment[0,80|2,80|0,2]// const[81,86] name[87,92] =[93,94] [[95,96] ][96,97] ;[97,98] const[99,104] name[105,114] =[115,116] ([117,118] name[118,119] )[119,120] =>[121,123] {[124,125] name[127,128] ?[129,130] name[131,136] .[136,137] name[137,141] ([141,142] num[142,143] )[143,144] :[145,146] false[147,152] ?[153,154] name[155,160] .[160,161] name[161,165] ([165,166] num[166,167] )[167,168] :[169,170] ([171,172] name[172,177] .[177,178] name[178,182] ([182,183] num[183,184] )[184,185] ,[185,186] name[187,192] .[192,193] name[193,197] ([197,198] num[198,200] )[200,201] )[201,202] ;[202,203] }[204,205] ;[205,206] const[207,212] name[213,223] =[224,225] ([226,227] name[227,228] )[228,229] =>[230,232] {[233,234] name[236,237] ?[238,239] ([240,241] true[241,245] ?[246,247] ([248,249] name[249,254] .[254,255] name[255,259] ([259,260] num[260,261] )[261,262] ,[262,263] name[264,269] .[269,270] name[270,274] ([274,275] num[275,277] )[277,278] )[278,279] :[280,281] name[282,287] .[287,288] name[288,292] ([292,293] num[293,294] )[294,295] )[295,296] :[297,298] name[299,304] .[304,305] name[305,309] ([309,310] num[310,311] )[311,312] ;[312,313] }[314,315] ;[315,316] const[317,322] name[323,327] =[328,329] ([330,331] name[331,332] )[332,333] =>[334,336] {[337,338] name[340,341] ?[342,343] ([344,345] num[345,346] ?[347,348] ([349,350] name[350,355] .[355,356] name[356,360] ([360,361] num[361,362] )[362,363] ,[363,364] name[365,370] .[370,371] name[371,375] ([375,376] num[376,377] )[377,378] )[378,379] :[380,381] name[382,387] .[387,388] name[388,392] ([392,393] num[393,394] )[394,395] )[395,396] :[397,398] num[399,400] ?[401,402] name[403,408] .[408,409] name[409,413] ([413,414] num[414,415] )[415,416] :[417,418] ([419,420] name[420,425] .[425,426] name[426,430] ([430,431] num[431,432] )[432,433] ,[433,434] name[435,440] .[440,441] name[441,445] ([445,446] num[446,447] )[447,448] )[448,449] ;[449,450] }[451,452] ;[452,453] const[454,459] name[460,466] =[467,468] ([469,470] name[470,471] ,[471,472] name[473,474] )[474,475] =>[476,478] {[479,480] name[482,483] ?[484,485] name[486,491] .[491,492] name[492,496] ([496,497] num[497,498] )[498,499] :[500,501] name[502,503] ?[504,505] name[506,511] .[511,512] name[512,516] ([516,517] num[517,518] )[518,519] :[520,521] num[522,523] ?[524,525] name[526,531] .[531,532] name[532,536] ([536,537] num[537,538] )[538,539] :[540,541] num[542,543] ?[544,545] name[546,551] .[551,552] name[552,556] ([556,557] num[557,558] )[558,559] :[560,561] ([562,563] name[563,568] .[568,569] name[569,573] ([573,574] num[574,575] )[575,576] ,[576,577] name[578,583] .[583,584] name[584,588] ([588,589] num[589,590] )[590,591] )[591,592] ;[592,593] }[594,595] ;[595,596] const[597,602] name[603,610] =[611,612] ([613,614] name[614,615] )[615,616] =>[617,619] {[620,621] !/~[623,624] ([624,625] name[625,626] ?[627,628] name[629,634] .[634,635] name[635,639] ([639,640] num[640,641] )[641,642] :[643,644] num[645,646] ?[647,648] name[649,654] .[654,655] name[655,659] ([659,660] num[660,661] )[661,662] :[663,664] ([665,666] name[666,671] .[671,672] name[672,676] ([676,677] num[677,678] )[678,679] ,[679,680] name[681,686] .[686,687] name[687,691] ([691,692] num[692,693] )[693,694] )[694,695] )[695,696] ;[696,697] }[698,699] ;[699,700] for[701,704] ([705,706] const[706,711] name[712,713] name[714,716] [[717,718] true[718,722] ,[722,723] false[724,729] ][729,730] )[730,731] {[732,733] name[735,744] ([744,745] name[745,746] )[746,747] ;[747,748] name[750,760] ([760,761] name[761,762] )[762,763] ;[763,764] name[766,770] ([770,771] name[771,772] )[772,773] ;[773,774] name[776,782] ([782,783] name[783,784] ,[784,785] true[786,790] )[790,791] ;[791,792] name[794,800] ([800,801] name[801,802] ,[802,803] false[804,809] )[809,810] ;[810,811] name[813,820] ([820,821] name[821,822] )[822,823] ;[823,824] }[825,826] name[827,834] .[834,835] name[835,838] ([838,839] name[839,844] .[844,845] name[845,849] ([849,850] )[850,851] )[851,852] ;[852,853] end=854
```

## parses: tree

```
Program[0,854] sourceType="module"
  body[0]: VariableDeclaration[81,98] kind="const"
    declarations: VariableDeclarator[87,97]
      id: Identifier[87,92] name="calls"
      init: ArrayExpression[95,97]
  body[1]: VariableDeclaration[99,206] kind="const"
    declarations: VariableDeclarator[105,205]
      id: Identifier[105,114] name="alternate"
      init: ArrowFunctionExpression[117,205]
        params: Identifier[118,119] name="v"
        body: BlockStatement[124,205]
          body: ExpressionStatement[127,203]
            expression: ConditionalExpression[127,202]
              test: Identifier[127,128] name="v"
              consequent: CallExpression[131,144]
                callee: MemberExpression[131,141]
                  object: Identifier[131,136] name="calls"
                  property: Identifier[137,141] name="push"
                arguments: Literal[142,143] value=7 raw="7"
              alternate: ConditionalExpression[147,202]
                test: Literal[147,152] value=false raw="false"
                consequent: CallExpression[155,168]
                  callee: MemberExpression[155,165]
                    object: Identifier[155,160] name="calls"
                    property: Identifier[161,165] name="push"
                  arguments: Literal[166,167] value=8 raw="8"
                alternate: SequenceExpression[172,201]
                  expressions[0]: CallExpression[172,185]
                    callee: MemberExpression[172,182]
                      object: Identifier[172,177] name="calls"
                      property: Identifier[178,182] name="push"
                    arguments: Literal[183,184] value=9 raw="9"
                  expressions[1]: CallExpression[187,201]
                    callee: MemberExpression[187,197]
                      object: Identifier[187,192] name="calls"
                      property: Identifier[193,197] name="push"
                    arguments: Literal[198,200] value=10 raw="10"
  body[2]: VariableDeclaration[207,316] kind="const"
    declarations: VariableDeclarator[213,315]
      id: Identifier[213,223] name="consequent"
      init: ArrowFunctionExpression[226,315]
        params: Identifier[227,228] name="v"
        body: BlockStatement[233,315]
          body: ExpressionStatement[236,313]
            expression: ConditionalExpression[236,312]
              test: Identifier[236,237] name="v"
              consequent: ConditionalExpression[241,295]
                test: Literal[241,245] value=true raw="true"
                consequent: SequenceExpression[249,278]
                  expressions[0]: CallExpression[249,262]
                    callee: MemberExpression[249,259]
                      object: Identifier[249,254] name="calls"
                      property: Identifier[255,259] name="push"
                    arguments: Literal[260,261] value=7 raw="7"
                  expressions[1]: CallExpression[264,278]
                    callee: MemberExpression[264,274]
                      object: Identifier[264,269] name="calls"
                      property: Identifier[270,274] name="push"
                    arguments: Literal[275,277] value=10 raw="10"
                alternate: CallExpression[282,295]
                  callee: MemberExpression[282,292]
                    object: Identifier[282,287] name="calls"
                    property: Identifier[288,292] name="push"
                  arguments: Literal[293,294] value=8 raw="8"
              alternate: CallExpression[299,312]
                callee: MemberExpression[299,309]
                  object: Identifier[299,304] name="calls"
                  property: Identifier[305,309] name="push"
                arguments: Literal[310,311] value=9 raw="9"
  body[3]: VariableDeclaration[317,453] kind="const"
    declarations: VariableDeclarator[323,452]
      id: Identifier[323,327] name="both"
      init: ArrowFunctionExpression[330,452]
        params: Identifier[331,332] name="v"
        body: BlockStatement[337,452]
          body: ExpressionStatement[340,450]
            expression: ConditionalExpression[340,449]
              test: Identifier[340,341] name="v"
              consequent: ConditionalExpression[345,395]
                test: Literal[345,346] value=1 raw="1"
                consequent: SequenceExpression[350,378]
                  expressions[0]: CallExpression[350,363]
                    callee: MemberExpression[350,360]
                      object: Identifier[350,355] name="calls"
                      property: Identifier[356,360] name="push"
                    arguments: Literal[361,362] value=1 raw="1"
                  expressions[1]: CallExpression[365,378]
                    callee: MemberExpression[365,375]
                      object: Identifier[365,370] name="calls"
                      property: Identifier[371,375] name="push"
                    arguments: Literal[376,377] value=2 raw="2"
                alternate: CallExpression[382,395]
                  callee: MemberExpression[382,392]
                    object: Identifier[382,387] name="calls"
                    property: Identifier[388,392] name="push"
                  arguments: Literal[393,394] value=3 raw="3"
              alternate: ConditionalExpression[399,449]
                test: Literal[399,400] value=0 raw="0"
                consequent: CallExpression[403,416]
                  callee: MemberExpression[403,413]
                    object: Identifier[403,408] name="calls"
                    property: Identifier[409,413] name="push"
                  arguments: Literal[414,415] value=4 raw="4"
                alternate: SequenceExpression[420,448]
                  expressions[0]: CallExpression[420,433]
                    callee: MemberExpression[420,430]
                      object: Identifier[420,425] name="calls"
                      property: Identifier[426,430] name="push"
                    arguments: Literal[431,432] value=5 raw="5"
                  expressions[1]: CallExpression[435,448]
                    callee: MemberExpression[435,445]
                      object: Identifier[435,440] name="calls"
                      property: Identifier[441,445] name="push"
                    arguments: Literal[446,447] value=6 raw="6"
  body[4]: VariableDeclaration[454,596] kind="const"
    declarations: VariableDeclarator[460,595]
      id: Identifier[460,466] name="nested"
      init: ArrowFunctionExpression[469,595]
        params[0]: Identifier[470,471] name="v"
        params[1]: Identifier[473,474] name="w"
        body: BlockStatement[479,595]
          body: ExpressionStatement[482,593]
            expression: ConditionalExpression[482,592]
              test: Identifier[482,483] name="v"
              consequent: CallExpression[486,499]
                callee: MemberExpression[486,496]
                  object: Identifier[486,491] name="calls"
                  property: Identifier[492,496] name="push"
                arguments: Literal[497,498] value=1 raw="1"
              alternate: ConditionalExpression[502,592]
                test: Identifier[502,503] name="w"
                consequent: CallExpression[506,519]
                  callee: MemberExpression[506,516]
                    object: Identifier[506,511] name="calls"
                    property: Identifier[512,516] name="push"
                  arguments: Literal[517,518] value=2 raw="2"
                alternate: ConditionalExpression[522,592]
                  test: Literal[522,523] value=0 raw="0"
                  consequent: CallExpression[526,539]
                    callee: MemberExpression[526,536]
                      object: Identifier[526,531] name="calls"
                      property: Identifier[532,536] name="push"
                    arguments: Literal[537,538] value=3 raw="3"
                  alternate: ConditionalExpression[542,592]
                    test: Literal[542,543] value=0 raw="0"
                    consequent: CallExpression[546,559]
                      callee: MemberExpression[546,556]
                        object: Identifier[546,551] name="calls"
                        property: Identifier[552,556] name="push"
                      arguments: Literal[557,558] value=4 raw="4"
                    alternate: SequenceExpression[563,591]
                      expressions[0]: CallExpression[563,576]
                        callee: MemberExpression[563,573]
                          object: Identifier[563,568] name="calls"
                          property: Identifier[569,573] name="push"
                        arguments: Literal[574,575] value=5 raw="5"
                      expressions[1]: CallExpression[578,591]
                        callee: MemberExpression[578,588]
                          object: Identifier[578,583] name="calls"
                          property: Identifier[584,588] name="push"
                        arguments: Literal[589,590] value=6 raw="6"
  body[5]: VariableDeclaration[597,700] kind="const"
    declarations: VariableDeclarator[603,699]
      id: Identifier[603,610] name="negated"
      init: ArrowFunctionExpression[613,699]
        params: Identifier[614,615] name="v"
        body: BlockStatement[620,699]
          body: ExpressionStatement[623,697]
            expression: UnaryExpression[623,696] prefix operator="!"
              argument: ConditionalExpression[625,695]
                test: Identifier[625,626] name="v"
                consequent: CallExpression[629,642]
                  callee: MemberExpression[629,639]
                    object: Identifier[629,634] name="calls"
                    property: Identifier[635,639] name="push"
                  arguments: Literal[640,641] value=1 raw="1"
                alternate: ConditionalExpression[645,695]
                  test: Literal[645,646] value=0 raw="0"
                  consequent: CallExpression[649,662]
                    callee: MemberExpression[649,659]
                      object: Identifier[649,654] name="calls"
                      property: Identifier[655,659] name="push"
                    arguments: Literal[660,661] value=2 raw="2"
                  alternate: SequenceExpression[666,694]
                    expressions[0]: CallExpression[666,679]
                      callee: MemberExpression[666,676]
                        object: Identifier[666,671] name="calls"
                        property: Identifier[672,676] name="push"
                      arguments: Literal[677,678] value=3 raw="3"
                    expressions[1]: CallExpression[681,694]
                      callee: MemberExpression[681,691]
                        object: Identifier[681,686] name="calls"
                        property: Identifier[687,691] name="push"
                      arguments: Literal[692,693] value=4 raw="4"
  body[6]: ForOfStatement[701,826]
    left: VariableDeclaration[706,713] kind="const"
      declarations: VariableDeclarator[712,713]
        id: Identifier[712,713] name="v"
    right: ArrayExpression[717,730]
      elements[0]: Literal[718,722] value=true raw="true"
      elements[1]: Literal[724,729] value=false raw="false"
    body: BlockStatement[732,826]
      body[0]: ExpressionStatement[735,748]
        expression: CallExpression[735,747]
          callee: Identifier[735,744] name="alternate"
          arguments: Identifier[745,746] name="v"
      body[1]: ExpressionStatement[750,764]
        expression: CallExpression[750,763]
          callee: Identifier[750,760] name="consequent"
          arguments: Identifier[761,762] name="v"
      body[2]: ExpressionStatement[766,774]
        expression: CallExpression[766,773]
          callee: Identifier[766,770] name="both"
          arguments: Identifier[771,772] name="v"
      body[3]: ExpressionStatement[776,792]
        expression: CallExpression[776,791]
          callee: Identifier[776,782] name="nested"
          arguments[0]: Identifier[783,784] name="v"
          arguments[1]: Literal[786,790] value=true raw="true"
      body[4]: ExpressionStatement[794,811]
        expression: CallExpression[794,810]
          callee: Identifier[794,800] name="nested"
          arguments[0]: Identifier[801,802] name="v"
          arguments[1]: Literal[804,809] value=false raw="false"
      body[5]: ExpressionStatement[813,824]
        expression: CallExpression[813,823]
          callee: Identifier[813,820] name="negated"
          arguments: Identifier[821,822] name="v"
  body[7]: ExpressionStatement[827,853]
    expression: CallExpression[827,852]
      callee: MemberExpression[827,838]
        object: Identifier[827,834] name="console"
        property: Identifier[835,838] name="log"
      arguments: CallExpression[839,851]
        callee: MemberExpression[839,849]
          object: Identifier[839,844] name="calls"
          property: Identifier[845,849] name="join"
```

## prints {"mode":"beautify"}: code

```
const calls = [];
const alternate = (v) => {
  v ? calls.push(7) : false ? calls.push(8) : (calls.push(9), calls.push(10));
};
const consequent = (v) => {
  v ? true ? (calls.push(7), calls.push(10)) : calls.push(8) : calls.push(9);
};
const both = (v) => {
  v ? 1 ? (calls.push(1), calls.push(2)) : calls.push(3) : 0 ? calls.push(4) : (
    calls.push(5),
    calls.push(6)
  );
};
const nested = (v, w) => {
  v ? calls.push(1) : w ? calls.push(2) : 0 ? calls.push(3) : 0 ? calls.push(
    4
  ) : (calls.push(5), calls.push(6));
};
const negated = (v) => {
  !(v ? calls.push(1) : 0 ? calls.push(2) : (calls.push(3), calls.push(4)));
};
for (const v of [true, false]) {
  alternate(v);
  consequent(v);
  both(v);
  nested(v, true);
  nested(v, false);
  negated(v);
}
console.log(calls.join());
```

## prints {"mode":"minify"}: code

```
const calls=[];const alternate=v=>{v?calls.push(7):false?calls.push(8):(calls.push(9),calls.push(10))};const consequent=v=>{v?true?(calls.push(7),calls.push(10)):calls.push(8):calls.push(9)};const both=v=>{v?1?(calls.push(1),calls.push(2)):calls.push(3):0?calls.push(4):(calls.push(5),calls.push(6))};const nested=(v,w)=>{v?calls.push(1):w?calls.push(2):0?calls.push(3):0?calls.push(4):(calls.push(5),calls.push(6))};const negated=v=>{!(v?calls.push(1):0?calls.push(2):(calls.push(3),calls.push(4)))};for(const v of[true,false]){alternate(v);consequent(v);both(v);nested(v,true);nested(v,false);negated(v)}console.log(calls.join());
```

## prints {"mode":"minify","mangle":false,"module":false,"sourceType":"script"}: code

```
const calls=[],alternate=v=>{v?calls.push(7):(calls.push(9),calls.push(10))},consequent=v=>{v?(calls.push(7),calls.push(10)):calls.push(9)},both=v=>{v?(calls.push(1),calls.push(2)):(calls.push(5),calls.push(6))},nested=(v,w)=>{v?calls.push(1):w?calls.push(2):(calls.push(5),calls.push(6))},negated=v=>{v?calls.push(1):(calls.push(3),calls.push(4))};for(let v of[!0,!1])alternate(v),consequent(v),both(v),nested(v,!0),nested(v,!1),negated(v);console.log(calls.join());
```

## prints {"mode":"minify","compress":true,"mangle":true,"module":false,"sourceType":"script"}: code

```
const calls=[],alternate=s=>{s?calls.push(7):(calls.push(9),calls.push(10))},consequent=s=>{s?(calls.push(7),calls.push(10)):calls.push(9)},both=s=>{s?(calls.push(1),calls.push(2)):(calls.push(5),calls.push(6))},nested=(s,l)=>{s?calls.push(1):l?calls.push(2):(calls.push(5),calls.push(6))},negated=s=>{s?calls.push(1):(calls.push(3),calls.push(4))};for(let s of[!0,!1])alternate(s),consequent(s),both(s),nested(s,!0),nested(s,!1),negated(s);console.log(calls.join());
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false,"module":false,"sourceType":"script"}: code

```
const calls=[],alternate=v=>{v?calls.push(7):(calls.push(9),calls.push(10))},consequent=v=>{v?(calls.push(7),calls.push(10)):calls.push(9)},both=v=>{v?(calls.push(1),calls.push(2)):(calls.push(5),calls.push(6))},nested=(v,w)=>{v?calls.push(1):w?calls.push(2):(calls.push(5),calls.push(6))},negated=v=>{v?calls.push(1):(calls.push(3),calls.push(4))};for(let v of[!0,!1])alternate(v),consequent(v),both(v),nested(v,!0),nested(v,!1),negated(v);console.log(calls.join());
```

## prints {"mode":"copy"}: code

```
// A sequence a constant test leaves in a branch of `?:` runs on that side only.
const calls = [];
const alternate = (v) => {
	v ? calls.push(7) : false ? calls.push(8) : (calls.push(9), calls.push(10));
};
const consequent = (v) => {
	v ? (true ? (calls.push(7), calls.push(10)) : calls.push(8)) : calls.push(9);
};
const both = (v) => {
	v ? (1 ? (calls.push(1), calls.push(2)) : calls.push(3)) : 0 ? calls.push(4) : (calls.push(5), calls.push(6));
};
const nested = (v, w) => {
	v ? calls.push(1) : w ? calls.push(2) : 0 ? calls.push(3) : 0 ? calls.push(4) : (calls.push(5), calls.push(6));
};
const negated = (v) => {
	!(v ? calls.push(1) : 0 ? calls.push(2) : (calls.push(3), calls.push(4)));
};
for (const v of [true, false]) {
	alternate(v);
	consequent(v);
	both(v);
	nested(v, true);
	nested(v, false);
	negated(v);
}
console.log(calls.join());

```
