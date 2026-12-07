## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,30] )[30,31] {[32,33] name[35,38] .[38,39] name[39,43] ([43,44] name[44,49] )[49,50] ;[50,51] return[53,59] name[60,65] ;[65,66] }[67,68] comment[69,136|71,136|69,71]// function[137,145] name[146,151] ([151,152] name[152,153] )[153,154] {[155,156] if[158,160] ([161,162] name[162,163] )[163,164] {[165,166] name[169,170] :[170,171] name[172,173] ([173,174] num[174,175] )[175,176] ;[176,177] name[180,181] ([181,182] num[182,183] )[183,184] ;[184,185] }[187,188] else[189,193] name[194,195] ([195,196] num[196,197] )[197,198] ;[198,199] }[200,201] function[202,210] name[211,215] ([215,216] name[216,217] )[217,218] {[219,220] if[222,224] ([225,226] name[226,227] )[227,228] {[229,230] name[233,234] ([234,235] num[235,236] )[236,237] ;[237,238] name[241,242] :[242,243] {[244,245] name[249,250] ([250,251] num[251,252] )[252,253] ;[253,254] name[258,259] ([259,260] num[260,261] )[261,262] ;[262,263] }[266,267] }[269,270] else[271,275] name[276,277] ([277,278] num[278,279] )[279,280] ;[280,281] }[282,283] function[284,292] name[293,299] ([299,300] name[300,301] )[301,302] {[303,304] if[306,308] ([309,310] name[310,311] )[311,312] {[313,314] name[317,318] :[318,319] name[320,321] :[321,322] {[323,324] name[328,329] ([329,330] num[330,331] )[331,332] ;[332,333] name[337,338] ([338,339] num[339,340] )[340,341] ;[341,342] }[345,346] }[348,349] else[350,354] name[355,356] ([356,357] num[357,359] )[359,360] ;[360,361] }[362,363] function[364,372] name[373,382] ([382,383] name[383,384] )[384,385] {[386,387] if[389,391] ([392,393] name[393,394] )[394,395] {[396,397] name[400,401] ([401,402] num[402,404] )[404,405] ;[405,406] name[409,410] :[410,411] name[412,413] ([413,414] num[414,416] )[416,417] ;[417,418] }[420,421] name[423,424] ([424,425] num[425,427] )[427,428] ;[428,429] }[430,431] comment[432,505|434,505|432,434]// function[506,514] name[515,523] ([523,524] name[524,525] )[525,526] {[527,528] name[530,531] =[532,533] function[534,542] ([543,544] )[544,545] {[546,547] return[550,556] name[557,558] ([558,559] num[559,561] )[561,562] ;[562,563] }[565,566] ;[566,567] return[569,575] name[576,577] ;[577,578] }[579,580] function[581,589] name[590,596] ([596,597] name[597,598] )[598,599] {[600,601] name[603,604] =[605,606] class[607,612] {[613,614] }[614,615] ;[615,616] throw[618,623] name[624,625] ;[625,626] }[627,628] for[629,632] ([633,634] var[634,637] name[638,639] =[640,641] num[642,643] ;[643,644] name[645,646] </>/<=/>=[647,648] num[649,650] ;[650,651] name[652,653] ++/--[653,655] )[655,656] {[657,658] name[660,665] ([665,666] name[666,667] )[667,668] ;[668,669] name[671,675] ([675,676] name[676,677] )[677,678] ;[678,679] name[681,687] ([687,688] name[688,689] )[689,690] ;[690,691] name[693,702] ([702,703] name[703,704] )[704,705] ;[705,706] name[708,716] ([716,717] name[717,718] )[718,719] ([719,720] )[720,721] ;[721,722] try[724,727] {[728,729] name[732,738] ([738,739] name[739,740] )[740,741] ;[741,742] }[744,745] catch[746,751] ([752,753] name[753,754] )[754,755] {[756,757] name[760,761] ([761,762] typeof[762,768] name[769,770] )[770,771] ;[771,772] }[774,775] }[776,777] name[778,785] .[785,786] name[786,789] ([789,790] name[790,793] .[793,794] name[794,798] ([798,799] )[799,800] )[800,801] ;[801,802] end=803
```

## parses: tree

```
Program[0,803] sourceType="module"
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
  body[5]: FunctionDeclaration[364,431]
    id: Identifier[373,382] name="statement"
    params: Identifier[383,384] name="a"
    body: BlockStatement[386,431]
      body[0]: IfStatement[389,421]
        test: Identifier[393,394] name="a"
        consequent: BlockStatement[396,421]
          body[0]: ExpressionStatement[400,406]
            expression: CallExpression[400,405]
              callee: Identifier[400,401] name="g"
              arguments: Literal[402,404] value=11 raw="11"
          body[1]: LabeledStatement[409,418]
            label: Identifier[409,410] name="x"
            body: ExpressionStatement[412,418]
              expression: CallExpression[412,417]
                callee: Identifier[412,413] name="g"
                arguments: Literal[414,416] value=12 raw="12"
      body[1]: ExpressionStatement[423,429]
        expression: CallExpression[423,428]
          callee: Identifier[423,424] name="g"
          arguments: Literal[425,427] value=13 raw="13"
  body[6]: FunctionDeclaration[506,580]
    id: Identifier[515,523] name="returned"
    params: Identifier[524,525] name="s"
    body: BlockStatement[527,580]
      body[0]: ExpressionStatement[530,567]
        expression: AssignmentExpression[530,566] operator="="
          left: Identifier[530,531] name="s"
          right: FunctionExpression[534,566]
            body: BlockStatement[546,566]
              body: ReturnStatement[550,563]
                argument: CallExpression[557,562]
                  callee: Identifier[557,558] name="g"
                  arguments: Literal[559,561] value=14 raw="14"
      body[1]: ReturnStatement[569,578]
        argument: Identifier[576,577] name="s"
  body[7]: FunctionDeclaration[581,628]
    id: Identifier[590,596] name="thrown"
    params: Identifier[597,598] name="s"
    body: BlockStatement[600,628]
      body[0]: ExpressionStatement[603,616]
        expression: AssignmentExpression[603,615] operator="="
          left: Identifier[603,604] name="s"
          right: ClassExpression[607,615]
            body: ClassBody[613,615]
      body[1]: ThrowStatement[618,626]
        argument: Identifier[624,625] name="s"
  body[8]: ForStatement[629,777]
    init: VariableDeclaration[634,643] kind="var"
      declarations: VariableDeclarator[638,643]
        id: Identifier[638,639] name="a"
        init: Literal[642,643] value=0 raw="0"
    test: BinaryExpression[645,650] operator="<"
      left: Identifier[645,646] name="a"
      right: Literal[649,650] value=2 raw="2"
    update: UpdateExpression[652,655] operator="++"
      argument: Identifier[652,653] name="a"
    body: BlockStatement[657,777]
      body[0]: ExpressionStatement[660,669]
        expression: CallExpression[660,668]
          callee: Identifier[660,665] name="first"
          arguments: Identifier[666,667] name="a"
      body[1]: ExpressionStatement[671,679]
        expression: CallExpression[671,678]
          callee: Identifier[671,675] name="last"
          arguments: Identifier[676,677] name="a"
      body[2]: ExpressionStatement[681,691]
        expression: CallExpression[681,690]
          callee: Identifier[681,687] name="nested"
          arguments: Identifier[688,689] name="a"
      body[3]: ExpressionStatement[693,706]
        expression: CallExpression[693,705]
          callee: Identifier[693,702] name="statement"
          arguments: Identifier[703,704] name="a"
      body[4]: ExpressionStatement[708,722]
        expression: CallExpression[708,721]
          callee: CallExpression[708,719]
            callee: Identifier[708,716] name="returned"
            arguments: Identifier[717,718] name="a"
      body[5]: TryStatement[724,775]
        block: BlockStatement[728,745]
          body: ExpressionStatement[732,742]
            expression: CallExpression[732,741]
              callee: Identifier[732,738] name="thrown"
              arguments: Identifier[739,740] name="a"
        handler: CatchClause[746,775]
          param: Identifier[753,754] name="e"
          body: BlockStatement[756,775]
            body: ExpressionStatement[760,772]
              expression: CallExpression[760,771]
                callee: Identifier[760,761] name="g"
                arguments: UnaryExpression[762,770] prefix operator="typeof"
                  argument: Identifier[769,770] name="e"
  body[9]: ExpressionStatement[778,802]
    expression: CallExpression[778,801]
      callee: MemberExpression[778,789]
        object: Identifier[778,785] name="console"
        property: Identifier[786,789] name="log"
      arguments: CallExpression[790,800]
        callee: MemberExpression[790,798]
          object: Identifier[790,793] name="log"
          property: Identifier[794,798] name="join"
```

## prints {"mode":"minify"}: code

```
var log=[];function g(value){log.push(value);return value}function first(a){if(a){x:g(1);g(2)}else g(3)}function last(a){if(a){g(4);x:{g(5);g(6)}}else g(7)}function nested(a){if(a){x:y:{g(8);g(9)}}else g(10)}function statement(a){if(a){g(11);x:g(12)}g(13)}function returned(s){s=function(){return g(14)};return s}function thrown(s){s=class{};throw s}for(var a=0;a<2;a++){first(a);last(a);nested(a);statement(a);returned(a)();try{thrown(a)}catch(e){g(typeof e)}}console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function g(value){return log.push(value),value}function first(a){a?(g(1),g(2)):g(3)}function last(a){a?(g(4),g(5),g(6)):g(7)}function nested(a){a?(g(8),g(9)):g(10)}function statement(a){if(a)g(11),g(12);g(13)}function returned(s){return function(){return g(14)}}function thrown(s){throw class{}}for(var a=0;a<2;a++){first(a),last(a),nested(a),statement(a),returned()();try{thrown()}catch(e){g(typeof e)}}console.log(log.join());
```
