## tokenizes: tokens

```
function[0,8] name[9,20] ([20,21] name[21,30] ,[30,31] name[32,38] )[38,39] {[40,41] return[42,48] ([49,50] name[50,59] +/-[60,61] string[62,64|63,63]="" )[64,65] +/-[66,67] ([68,69] name[69,75] +/-[76,77] string[78,80|79,79]="" )[80,81] ;[81,82] }[83,84] function[85,93] name[94,101] ([101,102] name[102,107] ,[107,108] name[109,110] ,[110,111] name[112,113] )[113,114] {[115,116] return[117,123] ([124,125] name[125,130] +/-[131,132] string[133,135|134,134]="" )[135,136] +/-[137,138] ([139,140] ([140,141] name[141,142] +/-[143,144] name[145,146] )[146,147] +/-[148,149] string[150,152|151,151]="" )[152,153] ;[153,154] }[155,156] function[157,165] name[166,173] ([173,174] name[174,179] ,[179,180] name[181,187] )[187,188] {[189,190] return[191,197] ([198,199] name[199,204] +/-[205,206] string[207,209|208,208]="" )[209,210] +/-[211,212] ([213,214] ([214,215] +/-[215,216] name[216,222] )[222,223] +/-[224,225] string[226,228|227,227]="" )[228,229] ;[229,230] }[231,232] function[233,241] name[242,249] ([249,250] name[250,255] ,[255,256] name[257,263] )[263,264] {[265,266] return[267,273] ([274,275] name[275,280] +/-[281,282] string[283,285|284,284]="" )[285,286] +/-[287,288] ([289,290] ([290,291] ++/--[291,293] name[293,299] )[299,300] +/-[301,302] string[303,305|304,304]="" )[305,306] ;[306,307] }[308,309] function[310,318] name[319,325] ([325,326] name[326,331] ,[331,332] name[333,339] ,[339,340] name[341,346] )[346,347] {[348,349] return[350,356] ([357,358] name[358,363] +/-[364,365] string[366,368|367,367]="" )[368,369] +/-[370,371] ([372,373] ([373,374] name[374,380] ?[381,382] name[383,389] :[390,391] name[392,397] )[397,398] +/-[399,400] string[401,403|402,402]="" )[403,404] ;[404,405] }[406,407] var[408,411] name[412,417] =[418,419] {[420,421] [[422,423] name[423,429] .[429,430] name[430,441] ][441,442] ([442,443] name[443,447] )[447,448] {[449,450] name[452,459] .[459,460] name[460,463] ([463,464] string[464,470|465,469]="hint" ,[470,471] name[472,476] )[476,477] ;[477,478] return[480,486] name[487,491] ==/!=/===/!==[492,495] string[496,504|497,503]="number" ?[505,506] num[507,508] :[509,510] string[511,517|512,516]="text" ;[517,518] }[519,520] }[521,522] ;[522,523] name[524,531] .[531,532] name[532,535] ([535,536] string[536,542|537,541]="read" ,[542,543] name[544,555] ([555,556] name[556,561] ,[561,562] name[563,568] )[568,569] )[569,570] ;[570,571] name[572,579] .[579,580] name[580,583] ([583,584] string[584,591|585,590]="group" ,[591,592] name[593,600] ([600,601] string[601,609|602,608]="prefix" ,[609,610] num[611,612] ,[612,613] num[614,615] )[615,616] )[616,617] ;[617,618] name[619,626] .[626,627] name[627,630] ([630,631] string[631,640|632,639]="numeric" ,[640,641] name[642,649] ([649,650] string[650,658|651,657]="prefix" ,[658,659] name[660,665] )[665,666] )[666,667] ;[667,668] name[669,676] .[676,677] name[677,680] ([680,681] string[681,689|682,688]="update" ,[689,690] name[691,698] ([698,699] string[699,707|700,706]="prefix" ,[707,708] num[709,710] )[710,711] )[711,712] ;[712,713] name[714,721] .[721,722] name[722,725] ([725,726] string[726,734|727,733]="choose" ,[734,735] name[736,742] ([742,743] string[743,751|744,750]="prefix" ,[751,752] num[753,754] ,[754,755] name[756,761] )[761,762] )[762,763] ;[763,764] try[765,768] {[769,770] name[771,782] ([782,783] name[783,789] ([789,790] string[790,797|791,796]="first" )[797,798] ,[798,799] name[800,805] )[805,806] ;[806,807] }[808,809] catch[810,815] ([816,817] name[817,822] )[822,823] {[824,825] name[826,833] .[833,834] name[834,837] ([837,838] string[838,852|839,851]="first symbol" ,[852,853] name[854,859] .[859,860] name[860,864] )[864,865] ;[865,866] }[867,868] try[869,872] {[873,874] name[875,886] ([886,887] name[887,892] ,[892,893] name[894,900] ([900,901] string[901,909|902,908]="second" )[909,910] )[910,911] ;[911,912] }[913,914] catch[915,920] ([921,922] name[922,927] )[927,928] {[929,930] name[931,938] .[938,939] name[939,942] ([942,943] string[943,958|944,957]="second symbol" ,[958,959] name[960,965] .[965,966] name[966,970] )[970,971] ;[971,972] }[973,974] end=975
```

## parses: tree

```
Program[0,975] sourceType="script"
  body[0]: FunctionDeclaration[0,84]
    id: Identifier[9,20] name="concatenate"
    params[0]: Identifier[21,30] name="arguments"
    params[1]: Identifier[32,38] name="second"
    body: BlockStatement[40,84]
      body: ReturnStatement[42,82]
        argument: BinaryExpression[49,81] operator="+"
          left: BinaryExpression[50,64] operator="+"
            left: Identifier[50,59] name="arguments"
            right: Literal[62,64] raw="\"\""
          right: BinaryExpression[69,80] operator="+"
            left: Identifier[69,75] name="second"
            right: Literal[78,80] raw="\"\""
  body[1]: FunctionDeclaration[85,156]
    id: Identifier[94,101] name="grouped"
    params[0]: Identifier[102,107] name="first"
    params[1]: Identifier[109,110] name="x"
    params[2]: Identifier[112,113] name="y"
    body: BlockStatement[115,156]
      body: ReturnStatement[117,154]
        argument: BinaryExpression[124,153] operator="+"
          left: BinaryExpression[125,135] operator="+"
            left: Identifier[125,130] name="first"
            right: Literal[133,135] raw="\"\""
          right: BinaryExpression[140,152] operator="+"
            left: BinaryExpression[141,146] operator="+"
              left: Identifier[141,142] name="x"
              right: Identifier[145,146] name="y"
            right: Literal[150,152] raw="\"\""
  body[2]: FunctionDeclaration[157,232]
    id: Identifier[166,173] name="numeric"
    params[0]: Identifier[174,179] name="first"
    params[1]: Identifier[181,187] name="second"
    body: BlockStatement[189,232]
      body: ReturnStatement[191,230]
        argument: BinaryExpression[198,229] operator="+"
          left: BinaryExpression[199,209] operator="+"
            left: Identifier[199,204] name="first"
            right: Literal[207,209] raw="\"\""
          right: BinaryExpression[214,228] operator="+"
            left: UnaryExpression[215,222] prefix operator="+"
              argument: Identifier[216,222] name="second"
            right: Literal[226,228] raw="\"\""
  body[3]: FunctionDeclaration[233,309]
    id: Identifier[242,249] name="updated"
    params[0]: Identifier[250,255] name="first"
    params[1]: Identifier[257,263] name="second"
    body: BlockStatement[265,309]
      body: ReturnStatement[267,307]
        argument: BinaryExpression[274,306] operator="+"
          left: BinaryExpression[275,285] operator="+"
            left: Identifier[275,280] name="first"
            right: Literal[283,285] raw="\"\""
          right: BinaryExpression[290,305] operator="+"
            left: UpdateExpression[291,299] prefix operator="++"
              argument: Identifier[293,299] name="second"
            right: Literal[303,305] raw="\"\""
  body[4]: FunctionDeclaration[310,407]
    id: Identifier[319,325] name="choose"
    params[0]: Identifier[326,331] name="first"
    params[1]: Identifier[333,339] name="second"
    params[2]: Identifier[341,346] name="third"
    body: BlockStatement[348,407]
      body: ReturnStatement[350,405]
        argument: BinaryExpression[357,404] operator="+"
          left: BinaryExpression[358,368] operator="+"
            left: Identifier[358,363] name="first"
            right: Literal[366,368] raw="\"\""
          right: BinaryExpression[373,403] operator="+"
            left: ConditionalExpression[374,397]
              test: Identifier[374,380] name="second"
              consequent: Identifier[383,389] name="second"
              alternate: Identifier[392,397] name="third"
            right: Literal[401,403] raw="\"\""
  body[5]: VariableDeclaration[408,523] kind="var"
    declarations: VariableDeclarator[412,522]
      id: Identifier[412,417] name="value"
      init: ObjectExpression[420,522]
        properties: Property[422,520] computed method kind="init"
          key: MemberExpression[423,441]
            object: Identifier[423,429] name="Symbol"
            property: Identifier[430,441] name="toPrimitive"
          value: FunctionExpression[442,520]
            params: Identifier[443,447] name="hint"
            body: BlockStatement[449,520]
              body[0]: ExpressionStatement[452,478]
                expression: CallExpression[452,477]
                  callee: MemberExpression[452,463]
                    object: Identifier[452,459] name="console"
                    property: Identifier[460,463] name="log"
                  arguments[0]: Literal[464,470] value="hint" raw="\"hint\""
                  arguments[1]: Identifier[472,476] name="hint"
              body[1]: ReturnStatement[480,518]
                argument: ConditionalExpression[487,517]
                  test: BinaryExpression[487,504] operator="==="
                    left: Identifier[487,491] name="hint"
                    right: Literal[496,504] value="number" raw="\"number\""
                  consequent: Literal[507,508] value=4 raw="4"
                  alternate: Literal[511,517] value="text" raw="\"text\""
  body[6]: ExpressionStatement[524,571]
    expression: CallExpression[524,570]
      callee: MemberExpression[524,535]
        object: Identifier[524,531] name="console"
        property: Identifier[532,535] name="log"
      arguments[0]: Literal[536,542] value="read" raw="\"read\""
      arguments[1]: CallExpression[544,569]
        callee: Identifier[544,555] name="concatenate"
        arguments[0]: Identifier[556,561] name="value"
        arguments[1]: Identifier[563,568] name="value"
  body[7]: ExpressionStatement[572,618]
    expression: CallExpression[572,617]
      callee: MemberExpression[572,583]
        object: Identifier[572,579] name="console"
        property: Identifier[580,583] name="log"
      arguments[0]: Literal[584,591] value="group" raw="\"group\""
      arguments[1]: CallExpression[593,616]
        callee: Identifier[593,600] name="grouped"
        arguments[0]: Literal[601,609] value="prefix" raw="\"prefix\""
        arguments[1]: Literal[611,612] value=2 raw="2"
        arguments[2]: Literal[614,615] value=3 raw="3"
  body[8]: ExpressionStatement[619,668]
    expression: CallExpression[619,667]
      callee: MemberExpression[619,630]
        object: Identifier[619,626] name="console"
        property: Identifier[627,630] name="log"
      arguments[0]: Literal[631,640] value="numeric" raw="\"numeric\""
      arguments[1]: CallExpression[642,666]
        callee: Identifier[642,649] name="numeric"
        arguments[0]: Literal[650,658] value="prefix" raw="\"prefix\""
        arguments[1]: Identifier[660,665] name="value"
  body[9]: ExpressionStatement[669,713]
    expression: CallExpression[669,712]
      callee: MemberExpression[669,680]
        object: Identifier[669,676] name="console"
        property: Identifier[677,680] name="log"
      arguments[0]: Literal[681,689] value="update" raw="\"update\""
      arguments[1]: CallExpression[691,711]
        callee: Identifier[691,698] name="updated"
        arguments[0]: Literal[699,707] value="prefix" raw="\"prefix\""
        arguments[1]: Literal[709,710] value=2 raw="2"
  body[10]: ExpressionStatement[714,764]
    expression: CallExpression[714,763]
      callee: MemberExpression[714,725]
        object: Identifier[714,721] name="console"
        property: Identifier[722,725] name="log"
      arguments[0]: Literal[726,734] value="choose" raw="\"choose\""
      arguments[1]: CallExpression[736,762]
        callee: Identifier[736,742] name="choose"
        arguments[0]: Literal[743,751] value="prefix" raw="\"prefix\""
        arguments[1]: Literal[753,754] value=0 raw="0"
        arguments[2]: Identifier[756,761] name="value"
  body[11]: TryStatement[765,868]
    block: BlockStatement[769,809]
      body: ExpressionStatement[771,807]
        expression: CallExpression[771,806]
          callee: Identifier[771,782] name="concatenate"
          arguments[0]: CallExpression[783,798]
            callee: Identifier[783,789] name="Symbol"
            arguments: Literal[790,797] value="first" raw="\"first\""
          arguments[1]: Identifier[800,805] name="value"
    handler: CatchClause[810,868]
      param: Identifier[817,822] name="error"
      body: BlockStatement[824,868]
        body: ExpressionStatement[826,866]
          expression: CallExpression[826,865]
            callee: MemberExpression[826,837]
              object: Identifier[826,833] name="console"
              property: Identifier[834,837] name="log"
            arguments[0]: Literal[838,852] value="first symbol" raw="\"first symbol\""
            arguments[1]: MemberExpression[854,864]
              object: Identifier[854,859] name="error"
              property: Identifier[860,864] name="name"
  body[12]: TryStatement[869,974]
    block: BlockStatement[873,914]
      body: ExpressionStatement[875,912]
        expression: CallExpression[875,911]
          callee: Identifier[875,886] name="concatenate"
          arguments[0]: Identifier[887,892] name="value"
          arguments[1]: CallExpression[894,910]
            callee: Identifier[894,900] name="Symbol"
            arguments: Literal[901,909] value="second" raw="\"second\""
    handler: CatchClause[915,974]
      param: Identifier[922,927] name="error"
      body: BlockStatement[929,974]
        body: ExpressionStatement[931,972]
          expression: CallExpression[931,971]
            callee: MemberExpression[931,942]
              object: Identifier[931,938] name="console"
              property: Identifier[939,942] name="log"
            arguments[0]: Literal[943,958] value="second symbol" raw="\"second symbol\""
            arguments[1]: MemberExpression[960,970]
              object: Identifier[960,965] name="error"
              property: Identifier[966,970] name="name"
```

## prints {"mode":"beautify"}: code

```
throws: Binding arguments in strict mode (1:21)
```

## prints {"mode":"minify","sourceType":"script","module":false,"ecma":2020,"compress":{"ecma":2020},"mangle":true}: code

```
function concatenate(arguments,e){return arguments+``+e}function grouped(e,o,n){return e+``+(o+n+``)}function numeric(e,o){return e+``+(+o+``)}function updated(e,o){return e+``+(++o+``)}function choose(e,o,n){return e+``+((o||n)+``)}var value={[Symbol.toPrimitive]:e=>(console.log(`hint`,e),e===`number`?4:`text`)};console.log(`read`,concatenate(value,value)),console.log(`group`,grouped(`prefix`,2,3)),console.log(`numeric`,numeric(`prefix`,value)),console.log(`update`,updated(`prefix`,2)),console.log(`choose`,choose(`prefix`,0,value));try{concatenate(Symbol(`first`),value)}catch(e){console.log(`first symbol`,e.name)}try{concatenate(value,Symbol(`second`))}catch(e){console.log(`second symbol`,e.name)}
```
