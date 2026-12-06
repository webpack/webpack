## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,30] )[30,31] {[32,33] name[35,38] .[38,39] name[39,43] ([43,44] name[44,49] )[49,50] ;[50,51] return[53,59] name[60,65] ;[65,66] }[67,68] comment[69,147|71,147|69,71]// function[148,156] name[157,163] ([163,164] name[164,165] )[165,166] {[167,168] if[170,172] ([173,174] name[174,175] )[175,176] {[177,178] name[181,182] ([182,183] num[183,184] )[184,185] ;[185,186] return[189,195] name[196,197] ([197,198] num[198,199] )[199,200] ;[200,201] }[203,204] return[206,212] name[213,214] ([214,215] num[215,216] )[216,217] ;[217,218] }[219,220] function[221,229] name[230,237] ([237,238] name[238,239] ,[239,240] name[241,242] )[242,243] {[244,245] if[247,249] ([250,251] name[251,252] )[252,253] {[254,255] name[258,259] ([259,260] num[260,261] )[261,262] ;[262,263] name[266,267] ([267,268] num[268,269] )[269,270] ;[270,271] return[274,280] name[281,282] ([282,283] num[283,284] )[284,285] ;[285,286] }[288,289] if[291,293] ([294,295] name[295,296] )[296,297] return[298,304] name[305,306] ([306,307] num[307,308] )[308,309] ;[309,310] return[312,318] name[319,322] .[322,323] name[323,329] ;[329,330] }[331,332] var[333,336] name[337,342] =[343,344] ([345,346] name[346,347] )[347,348] =>[349,351] {[352,353] if[355,357] ([358,359] name[359,360] )[360,361] {[362,363] name[366,367] ([367,368] num[368,369] )[369,370] ;[370,371] return[374,380] name[381,382] ([382,383] num[383,385] )[385,386] ;[386,387] }[389,390] return[392,398] name[399,400] ([400,401] num[401,403] )[403,404] ;[404,405] }[406,407] ;[407,408] comment[409,476|411,476|409,411]// function[477,485] name[486,491] ([491,492] name[492,493] )[493,494] {[495,496] if[498,500] ([501,502] name[502,503] )[503,504] {[505,506] name[509,510] ([510,511] num[511,513] )[513,514] ;[514,515] ([518,519] function[519,527] ([528,529] )[529,530] {[531,532] name[536,537] ([537,538] num[538,540] )[540,541] ;[541,542] }[545,546] )[546,547] .[547,548] name[548,552] ([552,553] this[553,557] )[557,558] ;[558,559] return[562,568] name[569,570] ([570,571] num[571,573] )[573,574] ;[574,575] }[577,578] return[580,586] name[587,588] ([588,589] num[589,591] )[591,592] ;[592,593] }[594,595] comment[596,652|598,652|596,598]// function[653,661] name[662,665] ([665,666] )[666,667] {[668,669] string[671,680|672,679]="use asm" ;[680,681] function[683,691] name[692,697] ([697,698] name[698,699] )[699,700] {[701,702] if[705,707] ([708,709] name[709,710] )[710,711] {[712,713] name[717,718] ([718,719] string[719,722|720,721]="p" )[722,723] ;[723,724] name[728,729] ([729,730] string[730,733|731,732]="q" )[733,734] ;[734,735] }[738,739] else[740,744] name[745,746] ([746,747] string[747,750|748,749]="r" )[750,751] ;[751,752] }[754,755] return[757,763] name[764,769] ;[769,770] }[771,772] for[773,776] ([777,778] var[778,781] name[782,783] =[784,785] num[786,787] ;[787,788] name[789,790] </>/<=/>=[791,792] num[793,794] ;[794,795] name[796,797] ++/--[797,799] )[799,800] {[801,802] name[804,810] ([810,811] name[811,812] )[812,813] ;[813,814] name[816,823] ([823,824] name[824,825] ,[825,826] num[827,828] +/-[829,830] name[831,832] )[832,833] ;[833,834] name[836,841] ([841,842] name[842,843] )[843,844] ;[844,845] name[847,852] ([852,853] name[853,854] )[854,855] ;[855,856] name[858,861] ([861,862] )[862,863] ([863,864] name[864,865] )[865,866] ;[866,867] }[868,869] name[870,877] .[877,878] name[878,881] ([881,882] name[882,885] .[885,886] name[886,890] ([890,891] )[891,892] )[892,893] ;[893,894] end=895
```

## parses: tree

```
Program[0,895] sourceType="module"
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
  body[2]: FunctionDeclaration[148,220]
    id: Identifier[157,163] name="joined"
    params: Identifier[164,165] name="a"
    body: BlockStatement[167,220]
      body[0]: IfStatement[170,204]
        test: Identifier[174,175] name="a"
        consequent: BlockStatement[177,204]
          body[0]: ExpressionStatement[181,186]
            expression: CallExpression[181,185]
              callee: Identifier[181,182] name="g"
              arguments: Literal[183,184] value=1 raw="1"
          body[1]: ReturnStatement[189,201]
            argument: CallExpression[196,200]
              callee: Identifier[196,197] name="g"
              arguments: Literal[198,199] value=2 raw="2"
      body[1]: ReturnStatement[206,218]
        argument: CallExpression[213,217]
          callee: Identifier[213,214] name="g"
          arguments: Literal[215,216] value=3 raw="3"
  body[3]: FunctionDeclaration[221,332]
    id: Identifier[230,237] name="chained"
    params[0]: Identifier[238,239] name="a"
    params[1]: Identifier[241,242] name="b"
    body: BlockStatement[244,332]
      body[0]: IfStatement[247,289]
        test: Identifier[251,252] name="a"
        consequent: BlockStatement[254,289]
          body[0]: ExpressionStatement[258,263]
            expression: CallExpression[258,262]
              callee: Identifier[258,259] name="g"
              arguments: Literal[260,261] value=4 raw="4"
          body[1]: ExpressionStatement[266,271]
            expression: CallExpression[266,270]
              callee: Identifier[266,267] name="g"
              arguments: Literal[268,269] value=5 raw="5"
          body[2]: ReturnStatement[274,286]
            argument: CallExpression[281,285]
              callee: Identifier[281,282] name="g"
              arguments: Literal[283,284] value=6 raw="6"
      body[1]: IfStatement[291,310]
        test: Identifier[295,296] name="b"
        consequent: ReturnStatement[298,310]
          argument: CallExpression[305,309]
            callee: Identifier[305,306] name="g"
            arguments: Literal[307,308] value=7 raw="7"
      body[2]: ReturnStatement[312,330]
        argument: MemberExpression[319,329]
          object: Identifier[319,322] name="log"
          property: Identifier[323,329] name="length"
  body[4]: VariableDeclaration[333,408] kind="var"
    declarations: VariableDeclarator[337,407]
      id: Identifier[337,342] name="arrow"
      init: ArrowFunctionExpression[345,407]
        params: Identifier[346,347] name="a"
        body: BlockStatement[352,407]
          body[0]: IfStatement[355,390]
            test: Identifier[359,360] name="a"
            consequent: BlockStatement[362,390]
              body[0]: ExpressionStatement[366,371]
                expression: CallExpression[366,370]
                  callee: Identifier[366,367] name="g"
                  arguments: Literal[368,369] value=9 raw="9"
              body[1]: ReturnStatement[374,387]
                argument: CallExpression[381,386]
                  callee: Identifier[381,382] name="g"
                  arguments: Literal[383,385] value=10 raw="10"
          body[1]: ReturnStatement[392,405]
            argument: CallExpression[399,404]
              callee: Identifier[399,400] name="g"
              arguments: Literal[401,403] value=11 raw="11"
  body[5]: FunctionDeclaration[477,595]
    id: Identifier[486,491] name="opens"
    params: Identifier[492,493] name="a"
    body: BlockStatement[495,595]
      body[0]: IfStatement[498,578]
        test: Identifier[502,503] name="a"
        consequent: BlockStatement[505,578]
          body[0]: ExpressionStatement[509,515]
            expression: CallExpression[509,514]
              callee: Identifier[509,510] name="g"
              arguments: Literal[511,513] value=12 raw="12"
          body[1]: ExpressionStatement[518,559]
            expression: CallExpression[518,558]
              callee: MemberExpression[518,552]
                object: FunctionExpression[519,546]
                  body: BlockStatement[531,546]
                    body: ExpressionStatement[536,542]
                      expression: CallExpression[536,541]
                        callee: Identifier[536,537] name="g"
                        arguments: Literal[538,540] value=13 raw="13"
                property: Identifier[548,552] name="call"
              arguments: ThisExpression[553,557]
          body[2]: ReturnStatement[562,575]
            argument: CallExpression[569,574]
              callee: Identifier[569,570] name="g"
              arguments: Literal[571,573] value=14 raw="14"
      body[1]: ReturnStatement[580,593]
        argument: CallExpression[587,592]
          callee: Identifier[587,588] name="g"
          arguments: Literal[589,591] value=15 raw="15"
  body[6]: FunctionDeclaration[653,772]
    id: Identifier[662,665] name="asm"
    body: BlockStatement[668,772]
      body[0]: ExpressionStatement[671,681] directive="use asm"
        expression: Literal[671,680] value="use asm" raw="\"use asm\""
      body[1]: FunctionDeclaration[683,755]
        id: Identifier[692,697] name="inner"
        params: Identifier[698,699] name="a"
        body: BlockStatement[701,755]
          body: IfStatement[705,752]
            test: Identifier[709,710] name="a"
            consequent: BlockStatement[712,739]
              body[0]: ExpressionStatement[717,724]
                expression: CallExpression[717,723]
                  callee: Identifier[717,718] name="g"
                  arguments: Literal[719,722] value="p" raw="\"p\""
              body[1]: ExpressionStatement[728,735]
                expression: CallExpression[728,734]
                  callee: Identifier[728,729] name="g"
                  arguments: Literal[730,733] value="q" raw="\"q\""
            alternate: ExpressionStatement[745,752]
              expression: CallExpression[745,751]
                callee: Identifier[745,746] name="g"
                arguments: Literal[747,750] value="r" raw="\"r\""
      body[2]: ReturnStatement[757,770]
        argument: Identifier[764,769] name="inner"
  body[7]: ForStatement[773,869]
    init: VariableDeclaration[778,787] kind="var"
      declarations: VariableDeclarator[782,787]
        id: Identifier[782,783] name="a"
        init: Literal[786,787] value=0 raw="0"
    test: BinaryExpression[789,794] operator="<"
      left: Identifier[789,790] name="a"
      right: Literal[793,794] value=2 raw="2"
    update: UpdateExpression[796,799] operator="++"
      argument: Identifier[796,797] name="a"
    body: BlockStatement[801,869]
      body[0]: ExpressionStatement[804,814]
        expression: CallExpression[804,813]
          callee: Identifier[804,810] name="joined"
          arguments: Identifier[811,812] name="a"
      body[1]: ExpressionStatement[816,834]
        expression: CallExpression[816,833]
          callee: Identifier[816,823] name="chained"
          arguments[0]: Identifier[824,825] name="a"
          arguments[1]: BinaryExpression[827,832] operator="-"
            left: Literal[827,828] value=1 raw="1"
            right: Identifier[831,832] name="a"
      body[2]: ExpressionStatement[836,845]
        expression: CallExpression[836,844]
          callee: Identifier[836,841] name="arrow"
          arguments: Identifier[842,843] name="a"
      body[3]: ExpressionStatement[847,856]
        expression: CallExpression[847,855]
          callee: Identifier[847,852] name="opens"
          arguments: Identifier[853,854] name="a"
      body[4]: ExpressionStatement[858,867]
        expression: CallExpression[858,866]
          callee: CallExpression[858,863]
            callee: Identifier[858,861] name="asm"
          arguments: Identifier[864,865] name="a"
  body[8]: ExpressionStatement[870,894]
    expression: CallExpression[870,893]
      callee: MemberExpression[870,881]
        object: Identifier[870,877] name="console"
        property: Identifier[878,881] name="log"
      arguments: CallExpression[882,892]
        callee: MemberExpression[882,890]
          object: Identifier[882,885] name="log"
          property: Identifier[886,890] name="join"
```

## prints {"mode":"minify"}: code

```
var log=[];function g(value){log.push(value);return value}function joined(a){if(a){g(1);return g(2)}return g(3)}function chained(a,b){if(a){g(4);g(5);return g(6)}if(b)return g(7);return log.length}var arrow=a=>{if(a){g(9);return g(10)}return g(11)};function opens(a){if(a){g(12);(function(){g(13)}).call(this);return g(14)}return g(15)}function asm(){"use asm";function inner(a){if(a){g("p");g("q")}else g("r")}return inner}for(var a=0;a<2;a++){joined(a);chained(a,1-a);arrow(a);opens(a);asm()(a)}console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function g(value){return log.push(value),value}function joined(a){return a?(g(1),g(2)):g(3)}function chained(a,b){return a?(g(4),g(5),g(6)):b?g(7):log.length}var arrow=a=>a?(g(9),g(10)):g(11);function opens(a){if(a)return g(12),function(){g(13)}.call(this),g(14);return g(15)}function asm(){"use asm";return function(a){if(a){g("p");g("q")}else g("r")}}for(var a=0;a<2;a++)joined(a),chained(a,1-a),arrow(a),opens(a),asm()(a);console.log(log.join());
```
