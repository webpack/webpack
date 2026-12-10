## tokenizes: tokens

```
comment[0,70|2,70|0,2]// comment[71,123|73,123|71,73]// var[124,127] name[128,131] =[132,133] [[134,135] ][135,136] ;[136,137] function[138,146] name[147,152] ([152,153] )[153,154] {[155,156] }[156,157] name[158,163] ([163,164] )[164,165] ;[165,166] name[167,172] ([172,173] name[173,176] .[176,177] name[177,181] ([181,182] string[182,192|183,191]="argument" )[192,193] )[193,194] ;[194,195] name[196,203] .[203,204] name[204,207] ([207,208] ([208,209] name[209,214] ([214,215] )[215,216] ,[216,217] !/~[218,219] num[219,220] )[220,221] ,[221,222] name[223,226] .[226,227] name[227,231] ([231,232] )[232,233] )[233,234] ;[234,235] function[236,244] name[245,253] ([253,254] name[254,265] )[265,266] {[267,268] function[270,278] name[279,283] ([283,284] )[284,285] {[286,287] }[287,288] name[290,294] =[295,296] name[297,308] ;[308,309] name[311,315] ([315,316] string[316,326|317,325]="replaced" )[326,327] ;[327,328] }[329,330] name[331,339] ([339,340] function[340,348] ([349,350] name[350,355] )[355,356] {[357,358] name[360,363] .[363,364] name[364,368] ([368,369] name[369,374] )[374,375] ;[375,376] }[377,378] )[378,379] ;[379,380] name[381,388] .[388,389] name[389,392] ([392,393] name[393,396] .[396,397] name[397,401] ([401,402] )[402,403] )[403,404] ;[404,405] comment[406,478|408,478|406,408]// ([479,480] function[480,488] ([489,490] name[490,497] )[497,498] {[499,500] name[502,505] .[505,506] name[506,510] ([510,511] name[511,517] ([517,518] name[518,525] )[525,526] )[526,527] ;[527,528] }[529,530] )[530,531] ([531,532] )[532,533] ;[533,534] ([535,536] function[536,544] ([545,546] name[546,551] )[551,552] {[553,554] name[556,559] .[559,560] name[560,564] ([564,565] delete[565,571] name[572,577] )[577,578] ;[578,579] }[580,581] )[581,582] ([582,583] )[583,584] ;[584,585] name[586,593] .[593,594] name[594,597] ([597,598] name[598,601] .[601,602] name[602,606] ([606,607] )[607,608] )[608,609] ;[609,610] function[611,619] name[620,627] ([627,628] name[628,629] )[629,630] {[631,632] return[634,640] name[641,642] </>/<=/>=[643,644] num[645,646] ?[647,648] name[649,656] ([656,657] name[657,658] +/-[659,660] num[661,662] )[662,663] :[664,665] name[666,667] ;[667,668] }[669,670] name[671,678] .[678,679] name[679,682] ([682,683] name[683,690] ([690,691] num[691,692] )[692,693] )[693,694] ;[694,695] comment[696,771|698,771|696,698]// comment[772,818|774,818|772,774]// var[819,822] name[823,829] =[830,831] string[832,838|833,837]="FAIL" ;[838,839] ([840,841] function[841,849] ([850,851] name[851,857] )[857,858] {[859,860] name[862,868] =[869,870] string[871,877|872,876]="PASS" ;[877,878] return[880,886] ;[886,887] name[889,895] ([895,896] name[896,902] )[902,903] ;[903,904] }[905,906] )[906,907] ([907,908] )[908,909] ;[909,910] name[911,918] .[918,919] name[919,922] ([922,923] name[923,929] )[929,930] ;[930,931] ([932,933] function[933,941] ([942,943] )[943,944] {[945,946] name[948,951] .[951,952] name[952,956] ([956,957] string[957,963|958,962]="live" )[963,964] ;[964,965] return[967,973] ;[973,974] return[976,982] name[983,986] .[986,987] name[987,991] ([991,992] string[992,998|993,997]="dead" )[998,999] ;[999,1000] }[1001,1002] )[1002,1003] ([1003,1004] )[1004,1005] ;[1005,1006] !/~[1007,1008] ([1008,1009] function[1009,1017] ([1018,1019] )[1019,1020] {[1021,1022] name[1024,1027] .[1027,1028] name[1028,1032] ([1032,1033] string[1033,1038|1034,1037]="ran" )[1038,1039] ;[1039,1040] return[1042,1048] ;[1048,1049] var[1051,1054] name[1055,1062] ;[1062,1063] name[1065,1068] .[1068,1069] name[1069,1073] ([1073,1074] name[1074,1081] )[1081,1082] ;[1082,1083] }[1084,1085] )[1085,1086] ([1086,1087] )[1087,1088] ;[1088,1089] name[1090,1097] .[1097,1098] name[1098,1101] ([1101,1102] name[1102,1105] .[1105,1106] name[1106,1110] ([1110,1111] )[1111,1112] )[1112,1113] ;[1113,1114] end=1115
```

## parses: tree

```
Program[0,1115] sourceType="script"
  body[0]: VariableDeclaration[124,137] kind="var"
    declarations: VariableDeclarator[128,136]
      id: Identifier[128,131] name="log"
      init: ArrayExpression[134,136]
  body[1]: FunctionDeclaration[138,157]
    id: Identifier[147,152] name="empty"
    body: BlockStatement[155,157]
  body[2]: ExpressionStatement[158,166]
    expression: CallExpression[158,165]
      callee: Identifier[158,163] name="empty"
  body[3]: ExpressionStatement[167,195]
    expression: CallExpression[167,194]
      callee: Identifier[167,172] name="empty"
      arguments: CallExpression[173,193]
        callee: MemberExpression[173,181]
          object: Identifier[173,176] name="log"
          property: Identifier[177,181] name="push"
        arguments: Literal[182,192] value="argument" raw="\"argument\""
  body[4]: ExpressionStatement[196,235]
    expression: CallExpression[196,234]
      callee: MemberExpression[196,207]
        object: Identifier[196,203] name="console"
        property: Identifier[204,207] name="log"
      arguments[0]: SequenceExpression[209,220]
        expressions[0]: CallExpression[209,216]
          callee: Identifier[209,214] name="empty"
        expressions[1]: UnaryExpression[218,220] prefix operator="!"
          argument: Literal[219,220] value=0 raw="0"
      arguments[1]: CallExpression[223,233]
        callee: MemberExpression[223,231]
          object: Identifier[223,226] name="log"
          property: Identifier[227,231] name="join"
  body[5]: FunctionDeclaration[236,330]
    id: Identifier[245,253] name="replaced"
    params: Identifier[254,265] name="replacement"
    body: BlockStatement[267,330]
      body[0]: FunctionDeclaration[270,288]
        id: Identifier[279,283] name="call"
        body: BlockStatement[286,288]
      body[1]: ExpressionStatement[290,309]
        expression: AssignmentExpression[290,308] operator="="
          left: Identifier[290,294] name="call"
          right: Identifier[297,308] name="replacement"
      body[2]: ExpressionStatement[311,328]
        expression: CallExpression[311,327]
          callee: Identifier[311,315] name="call"
          arguments: Literal[316,326] value="replaced" raw="\"replaced\""
  body[6]: ExpressionStatement[331,380]
    expression: CallExpression[331,379]
      callee: Identifier[331,339] name="replaced"
      arguments: FunctionExpression[340,378]
        params: Identifier[350,355] name="value"
        body: BlockStatement[357,378]
          body: ExpressionStatement[360,376]
            expression: CallExpression[360,375]
              callee: MemberExpression[360,368]
                object: Identifier[360,363] name="log"
                property: Identifier[364,368] name="push"
              arguments: Identifier[369,374] name="value"
  body[7]: ExpressionStatement[381,405]
    expression: CallExpression[381,404]
      callee: MemberExpression[381,392]
        object: Identifier[381,388] name="console"
        property: Identifier[389,392] name="log"
      arguments: CallExpression[393,403]
        callee: MemberExpression[393,401]
          object: Identifier[393,396] name="log"
          property: Identifier[397,401] name="join"
  body[8]: ExpressionStatement[479,534]
    expression: CallExpression[479,533]
      callee: FunctionExpression[480,530]
        params: Identifier[490,497] name="missing"
        body: BlockStatement[499,530]
          body: ExpressionStatement[502,528]
            expression: CallExpression[502,527]
              callee: MemberExpression[502,510]
                object: Identifier[502,505] name="log"
                property: Identifier[506,510] name="push"
              arguments: CallExpression[511,526]
                callee: Identifier[511,517] name="String"
                arguments: Identifier[518,525] name="missing"
  body[9]: ExpressionStatement[535,585]
    expression: CallExpression[535,584]
      callee: FunctionExpression[536,581]
        params: Identifier[546,551] name="named"
        body: BlockStatement[553,581]
          body: ExpressionStatement[556,579]
            expression: CallExpression[556,578]
              callee: MemberExpression[556,564]
                object: Identifier[556,559] name="log"
                property: Identifier[560,564] name="push"
              arguments: UnaryExpression[565,577] prefix operator="delete"
                argument: Identifier[572,577] name="named"
  body[10]: ExpressionStatement[586,610]
    expression: CallExpression[586,609]
      callee: MemberExpression[586,597]
        object: Identifier[586,593] name="console"
        property: Identifier[594,597] name="log"
      arguments: CallExpression[598,608]
        callee: MemberExpression[598,606]
          object: Identifier[598,601] name="log"
          property: Identifier[602,606] name="join"
  body[11]: FunctionDeclaration[611,670]
    id: Identifier[620,627] name="recurse"
    params: Identifier[628,629] name="n"
    body: BlockStatement[631,670]
      body: ReturnStatement[634,668]
        argument: ConditionalExpression[641,667]
          test: BinaryExpression[641,646] operator=">"
            left: Identifier[641,642] name="n"
            right: Literal[645,646] value=0 raw="0"
          consequent: CallExpression[649,663]
            callee: Identifier[649,656] name="recurse"
            arguments: BinaryExpression[657,662] operator="-"
              left: Identifier[657,658] name="n"
              right: Literal[661,662] value=1 raw="1"
          alternate: Identifier[666,667] name="n"
  body[12]: ExpressionStatement[671,695]
    expression: CallExpression[671,694]
      callee: MemberExpression[671,682]
        object: Identifier[671,678] name="console"
        property: Identifier[679,682] name="log"
      arguments: CallExpression[683,693]
        callee: Identifier[683,690] name="recurse"
        arguments: Literal[691,692] value=3 raw="3"
  body[13]: VariableDeclaration[819,839] kind="var"
    declarations: VariableDeclarator[823,838]
      id: Identifier[823,829] name="result"
      init: Literal[832,838] value="FAIL" raw="\"FAIL\""
  body[14]: ExpressionStatement[840,910]
    expression: CallExpression[840,909]
      callee: FunctionExpression[841,906]
        params: Identifier[851,857] name="unused"
        body: BlockStatement[859,906]
          body[0]: ExpressionStatement[862,878]
            expression: AssignmentExpression[862,877] operator="="
              left: Identifier[862,868] name="result"
              right: Literal[871,877] value="PASS" raw="\"PASS\""
          body[1]: ReturnStatement[880,887]
          body[2]: ExpressionStatement[889,904]
            expression: CallExpression[889,903]
              callee: Identifier[889,895] name="unused"
              arguments: Identifier[896,902] name="result"
  body[15]: ExpressionStatement[911,931]
    expression: CallExpression[911,930]
      callee: MemberExpression[911,922]
        object: Identifier[911,918] name="console"
        property: Identifier[919,922] name="log"
      arguments: Identifier[923,929] name="result"
  body[16]: ExpressionStatement[932,1006]
    expression: CallExpression[932,1005]
      callee: FunctionExpression[933,1002]
        body: BlockStatement[945,1002]
          body[0]: ExpressionStatement[948,965]
            expression: CallExpression[948,964]
              callee: MemberExpression[948,956]
                object: Identifier[948,951] name="log"
                property: Identifier[952,956] name="push"
              arguments: Literal[957,963] value="live" raw="\"live\""
          body[1]: ReturnStatement[967,974]
          body[2]: ReturnStatement[976,1000]
            argument: CallExpression[983,999]
              callee: MemberExpression[983,991]
                object: Identifier[983,986] name="log"
                property: Identifier[987,991] name="push"
              arguments: Literal[992,998] value="dead" raw="\"dead\""
  body[17]: ExpressionStatement[1007,1089]
    expression: UnaryExpression[1007,1088] prefix operator="!"
      argument: CallExpression[1008,1088]
        callee: FunctionExpression[1009,1085]
          body: BlockStatement[1021,1085]
            body[0]: ExpressionStatement[1024,1040]
              expression: CallExpression[1024,1039]
                callee: MemberExpression[1024,1032]
                  object: Identifier[1024,1027] name="log"
                  property: Identifier[1028,1032] name="push"
                arguments: Literal[1033,1038] value="ran" raw="\"ran\""
            body[1]: ReturnStatement[1042,1049]
            body[2]: VariableDeclaration[1051,1063] kind="var"
              declarations: VariableDeclarator[1055,1062]
                id: Identifier[1055,1062] name="hoisted"
            body[3]: ExpressionStatement[1065,1083]
              expression: CallExpression[1065,1082]
                callee: MemberExpression[1065,1073]
                  object: Identifier[1065,1068] name="log"
                  property: Identifier[1069,1073] name="push"
                arguments: Identifier[1074,1081] name="hoisted"
  body[18]: ExpressionStatement[1090,1114]
    expression: CallExpression[1090,1113]
      callee: MemberExpression[1090,1101]
        object: Identifier[1090,1097] name="console"
        property: Identifier[1098,1101] name="log"
      arguments: CallExpression[1102,1112]
        callee: MemberExpression[1102,1110]
          object: Identifier[1102,1105] name="log"
          property: Identifier[1106,1110] name="join"
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (22:10)
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
var e=[];function n(){}e.push("argument"),console.log(!0,e.join()),function(e){e("replaced")}(function(n){e.push(n)}),console.log(e.join()),e.push("undefined"),e.push(!1),console.log(e.join());function o(e){return e>0?o(e-1):e}console.log(o(3));var l="FAIL";l="PASS",console.log(l),e.push("live"),!function(){e.push("ran")}(),console.log(e.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function empty(){}empty(),empty(log.push("argument")),console.log((empty(),!0),log.join());function replaced(replacement){replacement("replaced")}replaced(function(value){log.push(value)}),console.log(log.join()),log.push("undefined"),log.push(!1),console.log(log.join());function recurse(n){return n>0?recurse(n-1):n}console.log(recurse(3));var result="FAIL";result="PASS",console.log(result),log.push("live"),!function(){log.push("ran")}(),console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
var log=[];function empty(){}log.push("argument"),console.log(!0,log.join());function replaced(replacement){replacement("replaced")}replaced(function(value){log.push(value)}),console.log(log.join()),log.push("undefined"),log.push(!1),console.log(log.join());function recurse(n){return n>0?recurse(n-1):n}console.log(recurse(3));var result="FAIL";result="PASS",console.log(result),log.push("live"),!function(){log.push("ran")}(),console.log(log.join());
```

## prints {"mode":"minify","compress":{"ie8":true},"mangle":false}: code

```
var log=[];function empty(){}empty(),empty(log.push("argument")),console.log((empty(),!0),log.join());function replaced(replacement){replacement("replaced")}replaced(function(value){log.push(value)}),console.log(log.join()),function(missing){log.push(String(missing))}(),log.push(!1),console.log(log.join());function recurse(n){return n>0?recurse(n-1):n}console.log(recurse(3));var result="FAIL";result="PASS",console.log(result),log.push("live"),!function(){log.push("ran")}(),console.log(log.join());
```
