## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,30] )[30,31] {[32,33] name[35,38] .[38,39] name[39,43] ([43,44] name[44,49] )[49,50] ;[50,51] return[53,59] name[60,65] ;[65,66] }[67,68] comment[69,136|71,136|69,71]// function[137,145] name[146,151] ([151,152] name[152,153] )[153,154] {[155,156] if[158,160] ([161,162] name[162,163] )[163,164] {[165,166] name[169,170] :[170,171] name[172,173] ([173,174] num[174,175] )[175,176] ;[176,177] name[180,181] ([181,182] num[182,183] )[183,184] ;[184,185] }[187,188] else[189,193] name[194,195] ([195,196] num[196,197] )[197,198] ;[198,199] }[200,201] function[202,210] name[211,215] ([215,216] name[216,217] )[217,218] {[219,220] if[222,224] ([225,226] name[226,227] )[227,228] {[229,230] name[233,234] ([234,235] num[235,236] )[236,237] ;[237,238] name[241,242] :[242,243] {[244,245] name[249,250] ([250,251] num[251,252] )[252,253] ;[253,254] name[258,259] ([259,260] num[260,261] )[261,262] ;[262,263] }[266,267] }[269,270] else[271,275] name[276,277] ([277,278] num[278,279] )[279,280] ;[280,281] }[282,283] function[284,292] name[293,299] ([299,300] name[300,301] )[301,302] {[303,304] if[306,308] ([309,310] name[310,311] )[311,312] {[313,314] name[317,318] :[318,319] name[320,321] :[321,322] {[323,324] name[328,329] ([329,330] num[330,331] )[331,332] ;[332,333] name[337,338] ([338,339] num[339,340] )[340,341] ;[341,342] }[345,346] }[348,349] else[350,354] name[355,356] ([356,357] num[357,359] )[359,360] ;[360,361] }[362,363] comment[364,438|366,438|364,366]// function[439,447] name[448,452] ([452,453] name[453,454] )[454,455] {[456,457] if[459,461] ([462,463] name[463,464] )[464,465] {[466,467] name[470,471] ([471,472] num[472,474] )[474,475] ;[475,476] name[479,480] :[480,481] {[482,483] name[487,488] :[488,489] {[490,491] name[496,497] ([497,498] num[498,500] )[500,501] ;[501,502] name[507,508] ([508,509] num[509,511] )[511,512] ;[512,513] }[517,518] name[522,523] ([523,524] num[524,526] )[526,527] ;[527,528] }[531,532] }[534,535] else[536,540] name[541,542] ([542,543] num[543,545] )[545,546] ;[546,547] }[548,549] function[550,558] name[559,568] ([568,569] name[569,570] )[570,571] {[572,573] if[575,577] ([578,579] name[579,580] )[580,581] {[582,583] name[586,587] ([587,588] num[588,590] )[590,591] ;[591,592] name[595,596] :[596,597] name[598,599] ([599,600] num[600,602] )[602,603] ;[603,604] }[606,607] name[609,610] ([610,611] num[611,613] )[613,614] ;[614,615] }[616,617] comment[618,691|620,691|618,620]// function[692,700] name[701,709] ([709,710] name[710,711] )[711,712] {[713,714] name[716,717] =[718,719] function[720,728] ([729,730] )[730,731] {[732,733] return[736,742] name[743,744] ([744,745] num[745,747] )[747,748] ;[748,749] }[751,752] ;[752,753] return[755,761] name[762,763] ;[763,764] }[765,766] function[767,775] name[776,782] ([782,783] name[783,784] )[784,785] {[786,787] name[789,790] =[791,792] class[793,798] {[799,800] }[800,801] ;[801,802] throw[804,809] name[810,811] ;[811,812] }[813,814] for[815,818] ([819,820] var[820,823] name[824,825] =[826,827] num[828,829] ;[829,830] name[831,832] </>/<=/>=[833,834] num[835,836] ;[836,837] name[838,839] ++/--[839,841] )[841,842] {[843,844] name[846,851] ([851,852] name[852,853] )[853,854] ;[854,855] name[857,861] ([861,862] name[862,863] )[863,864] ;[864,865] name[867,873] ([873,874] name[874,875] )[875,876] ;[876,877] name[879,888] ([888,889] name[889,890] )[890,891] ;[891,892] name[894,898] ([898,899] name[899,900] )[900,901] ;[901,902] name[904,912] ([912,913] name[913,914] )[914,915] ([915,916] )[916,917] ;[917,918] try[920,923] {[924,925] name[928,934] ([934,935] name[935,936] )[936,937] ;[937,938] }[940,941] catch[942,947] ([948,949] name[949,950] )[950,951] {[952,953] name[956,957] ([957,958] typeof[958,964] name[965,966] )[966,967] ;[967,968] }[970,971] }[972,973] name[974,981] .[981,982] name[982,985] ([985,986] name[986,989] .[989,990] name[990,994] ([994,995] )[995,996] )[996,997] ;[997,998] end=999
```

## parses: tree

```
Program[0,999] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,68]
    id: Identifier[23,24] name="g"
    params: Identifier[25,30] name="value"
    body: BlockStatement[32,68]
      body[0]: ExpressionStatement[35,51]
        expression: CallExpression[35,50]
          callee: MemberExpression[35,43]
            object: Identifier[35,38] name="log"
            property: Identifier[39,43] name="push"
          arguments: Identifier[44,49] name="value"
      body[1]: ReturnStatement[53,66]
        argument: Identifier[60,65] name="value"
  body[2]: FunctionDeclaration[137,201]
    id: Identifier[146,151] name="first"
    params: Identifier[152,153] name="a"
    body: BlockStatement[155,201]
      body: IfStatement[158,199]
        test: Identifier[162,163] name="a"
        consequent: BlockStatement[165,188]
          body[0]: LabeledStatement[169,177]
            label: Identifier[169,170] name="x"
            body: ExpressionStatement[172,177]
              expression: CallExpression[172,176]
                callee: Identifier[172,173] name="g"
                arguments: Literal[174,175] value=1 raw="1"
          body[1]: ExpressionStatement[180,185]
            expression: CallExpression[180,184]
              callee: Identifier[180,181] name="g"
              arguments: Literal[182,183] value=2 raw="2"
        alternate: ExpressionStatement[194,199]
          expression: CallExpression[194,198]
            callee: Identifier[194,195] name="g"
            arguments: Literal[196,197] value=3 raw="3"
  body[3]: FunctionDeclaration[202,283]
    id: Identifier[211,215] name="last"
    params: Identifier[216,217] name="a"
    body: BlockStatement[219,283]
      body: IfStatement[222,281]
        test: Identifier[226,227] name="a"
        consequent: BlockStatement[229,270]
          body[0]: ExpressionStatement[233,238]
            expression: CallExpression[233,237]
              callee: Identifier[233,234] name="g"
              arguments: Literal[235,236] value=4 raw="4"
          body[1]: LabeledStatement[241,267]
            label: Identifier[241,242] name="x"
            body: BlockStatement[244,267]
              body[0]: ExpressionStatement[249,254]
                expression: CallExpression[249,253]
                  callee: Identifier[249,250] name="g"
                  arguments: Literal[251,252] value=5 raw="5"
              body[1]: ExpressionStatement[258,263]
                expression: CallExpression[258,262]
                  callee: Identifier[258,259] name="g"
                  arguments: Literal[260,261] value=6 raw="6"
        alternate: ExpressionStatement[276,281]
          expression: CallExpression[276,280]
            callee: Identifier[276,277] name="g"
            arguments: Literal[278,279] value=7 raw="7"
  body[4]: FunctionDeclaration[284,363]
    id: Identifier[293,299] name="nested"
    params: Identifier[300,301] name="a"
    body: BlockStatement[303,363]
      body: IfStatement[306,361]
        test: Identifier[310,311] name="a"
        consequent: BlockStatement[313,349]
          body: LabeledStatement[317,346]
            label: Identifier[317,318] name="x"
            body: LabeledStatement[320,346]
              label: Identifier[320,321] name="y"
              body: BlockStatement[323,346]
                body[0]: ExpressionStatement[328,333]
                  expression: CallExpression[328,332]
                    callee: Identifier[328,329] name="g"
                    arguments: Literal[330,331] value=8 raw="8"
                body[1]: ExpressionStatement[337,342]
                  expression: CallExpression[337,341]
                    callee: Identifier[337,338] name="g"
                    arguments: Literal[339,340] value=9 raw="9"
        alternate: ExpressionStatement[355,361]
          expression: CallExpression[355,360]
            callee: Identifier[355,356] name="g"
            arguments: Literal[357,359] value=10 raw="10"
  body[5]: FunctionDeclaration[439,549]
    id: Identifier[448,452] name="deep"
    params: Identifier[453,454] name="a"
    body: BlockStatement[456,549]
      body: IfStatement[459,547]
        test: Identifier[463,464] name="a"
        consequent: BlockStatement[466,535]
          body[0]: ExpressionStatement[470,476]
            expression: CallExpression[470,475]
              callee: Identifier[470,471] name="g"
              arguments: Literal[472,474] value=14 raw="14"
          body[1]: LabeledStatement[479,532]
            label: Identifier[479,480] name="x"
            body: BlockStatement[482,532]
              body[0]: LabeledStatement[487,518]
                label: Identifier[487,488] name="y"
                body: BlockStatement[490,518]
                  body[0]: ExpressionStatement[496,502]
                    expression: CallExpression[496,501]
                      callee: Identifier[496,497] name="g"
                      arguments: Literal[498,500] value=15 raw="15"
                  body[1]: ExpressionStatement[507,513]
                    expression: CallExpression[507,512]
                      callee: Identifier[507,508] name="g"
                      arguments: Literal[509,511] value=16 raw="16"
              body[1]: ExpressionStatement[522,528]
                expression: CallExpression[522,527]
                  callee: Identifier[522,523] name="g"
                  arguments: Literal[524,526] value=17 raw="17"
        alternate: ExpressionStatement[541,547]
          expression: CallExpression[541,546]
            callee: Identifier[541,542] name="g"
            arguments: Literal[543,545] value=18 raw="18"
  body[6]: FunctionDeclaration[550,617]
    id: Identifier[559,568] name="statement"
    params: Identifier[569,570] name="a"
    body: BlockStatement[572,617]
      body[0]: IfStatement[575,607]
        test: Identifier[579,580] name="a"
        consequent: BlockStatement[582,607]
          body[0]: ExpressionStatement[586,592]
            expression: CallExpression[586,591]
              callee: Identifier[586,587] name="g"
              arguments: Literal[588,590] value=11 raw="11"
          body[1]: LabeledStatement[595,604]
            label: Identifier[595,596] name="x"
            body: ExpressionStatement[598,604]
              expression: CallExpression[598,603]
                callee: Identifier[598,599] name="g"
                arguments: Literal[600,602] value=12 raw="12"
      body[1]: ExpressionStatement[609,615]
        expression: CallExpression[609,614]
          callee: Identifier[609,610] name="g"
          arguments: Literal[611,613] value=13 raw="13"
  body[7]: FunctionDeclaration[692,766]
    id: Identifier[701,709] name="returned"
    params: Identifier[710,711] name="s"
    body: BlockStatement[713,766]
      body[0]: ExpressionStatement[716,753]
        expression: AssignmentExpression[716,752] operator="="
          left: Identifier[716,717] name="s"
          right: FunctionExpression[720,752]
            body: BlockStatement[732,752]
              body: ReturnStatement[736,749]
                argument: CallExpression[743,748]
                  callee: Identifier[743,744] name="g"
                  arguments: Literal[745,747] value=14 raw="14"
      body[1]: ReturnStatement[755,764]
        argument: Identifier[762,763] name="s"
  body[8]: FunctionDeclaration[767,814]
    id: Identifier[776,782] name="thrown"
    params: Identifier[783,784] name="s"
    body: BlockStatement[786,814]
      body[0]: ExpressionStatement[789,802]
        expression: AssignmentExpression[789,801] operator="="
          left: Identifier[789,790] name="s"
          right: ClassExpression[793,801]
            body: ClassBody[799,801]
      body[1]: ThrowStatement[804,812]
        argument: Identifier[810,811] name="s"
  body[9]: ForStatement[815,973]
    init: VariableDeclaration[820,829] kind="var"
      declarations: VariableDeclarator[824,829]
        id: Identifier[824,825] name="a"
        init: Literal[828,829] value=0 raw="0"
    test: BinaryExpression[831,836] operator="<"
      left: Identifier[831,832] name="a"
      right: Literal[835,836] value=2 raw="2"
    update: UpdateExpression[838,841] operator="++"
      argument: Identifier[838,839] name="a"
    body: BlockStatement[843,973]
      body[0]: ExpressionStatement[846,855]
        expression: CallExpression[846,854]
          callee: Identifier[846,851] name="first"
          arguments: Identifier[852,853] name="a"
      body[1]: ExpressionStatement[857,865]
        expression: CallExpression[857,864]
          callee: Identifier[857,861] name="last"
          arguments: Identifier[862,863] name="a"
      body[2]: ExpressionStatement[867,877]
        expression: CallExpression[867,876]
          callee: Identifier[867,873] name="nested"
          arguments: Identifier[874,875] name="a"
      body[3]: ExpressionStatement[879,892]
        expression: CallExpression[879,891]
          callee: Identifier[879,888] name="statement"
          arguments: Identifier[889,890] name="a"
      body[4]: ExpressionStatement[894,902]
        expression: CallExpression[894,901]
          callee: Identifier[894,898] name="deep"
          arguments: Identifier[899,900] name="a"
      body[5]: ExpressionStatement[904,918]
        expression: CallExpression[904,917]
          callee: CallExpression[904,915]
            callee: Identifier[904,912] name="returned"
            arguments: Identifier[913,914] name="a"
      body[6]: TryStatement[920,971]
        block: BlockStatement[924,941]
          body: ExpressionStatement[928,938]
            expression: CallExpression[928,937]
              callee: Identifier[928,934] name="thrown"
              arguments: Identifier[935,936] name="a"
        handler: CatchClause[942,971]
          param: Identifier[949,950] name="e"
          body: BlockStatement[952,971]
            body: ExpressionStatement[956,968]
              expression: CallExpression[956,967]
                callee: Identifier[956,957] name="g"
                arguments: UnaryExpression[958,966] prefix operator="typeof"
                  argument: Identifier[965,966] name="e"
  body[10]: ExpressionStatement[974,998]
    expression: CallExpression[974,997]
      callee: MemberExpression[974,985]
        object: Identifier[974,981] name="console"
        property: Identifier[982,985] name="log"
      arguments: CallExpression[986,996]
        callee: MemberExpression[986,994]
          object: Identifier[986,989] name="log"
          property: Identifier[990,994] name="join"
```

## prints {"mode":"minify"}: code

```
var log=[];function g(value){log.push(value);return value}function first(a){if(a){x:g(1);g(2)}else g(3)}function last(a){if(a){g(4);x:{g(5);g(6)}}else g(7)}function nested(a){if(a){x:y:{g(8);g(9)}}else g(10)}function deep(a){if(a){g(14);x:{y:{g(15);g(16)}g(17)}}else g(18)}function statement(a){if(a){g(11);x:g(12)}g(13)}function returned(s){s=function(){return g(14)};return s}function thrown(s){s=class{};throw s}for(var a=0;a<2;a++){first(a);last(a);nested(a);statement(a);deep(a);returned(a)();try{thrown(a)}catch(e){g(typeof e)}}console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function g(value){return log.push(value),value}function first(a){a?(g(1),g(2)):g(3)}function last(a){a?(g(4),g(5),g(6)):g(7)}function nested(a){a?(g(8),g(9)):g(10)}function deep(a){a?(g(14),g(15),g(16),g(17)):g(18)}function statement(a){if(a)g(11),g(12);g(13)}function returned(s){return function(){return g(14)}}function thrown(s){throw class{}}for(var a=0;a<2;a++){first(a),last(a),nested(a),statement(a),deep(a),returned()();try{thrown()}catch(e){g(typeof e)}}console.log(log.join());
```

## prints {"mode":"beautify","compress":{},"mangle":false}: code

```
var log = [];
function g(value) {
return log.push(value), value;
}
function first(a) {
a ? (g(1),g(2)) : g(3);
}
function last(a) {
a ? (g(4),g(5),g(6)) : g(7);
}
function nested(a) {
a ? (g(8),g(9)) : g(10);
}
function deep(a) {
a ? (g(14),g(15),g(16),g(17)) : g(18);
}
function statement(a) {
if (a) g(11),g(12);
g(13);
}
function returned(s) {
return function() {
return g(14);
};
}
function thrown(s) {
throw class {};
}
for (var a = 0; a < 2; a++) {
first(a), last(a), nested(a), statement(a), deep(a), returned()();
try {
thrown();
} catch (e) {
g(typeof e);
}
}
console.log(log.join());
```
