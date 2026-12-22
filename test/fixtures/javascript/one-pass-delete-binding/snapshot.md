## tokenizes: tokens

```
comment[0,74|2,74|0,2]// comment[75,133|77,133|75,77]// var[134,137] name[138,143] =[144,145] num[146,148] ;[148,149] function[150,158] name[159,164] ([164,165] )[165,166] {[167,168] var[170,173] name[174,179] ;[179,180] if[182,184] ([185,186] delete[186,192] name[193,198] )[198,199] name[200,205] ++/--[205,207] ;[207,208] }[209,210] name[211,216] ([216,217] )[217,218] ;[218,219] name[220,227] .[227,228] name[228,231] ([231,232] name[232,237] )[237,238] ;[238,239] function[240,248] name[249,257] ([257,258] name[258,263] )[263,264] {[265,266] var[268,271] name[272,277] =[278,279] num[280,281] ;[281,282] try[284,287] {[288,289] throw[292,297] num[298,299] ;[299,300] }[302,303] catch[304,309] ([310,311] name[311,316] )[316,317] {[318,319] name[322,329] .[329,330] name[330,333] ([333,334] delete[334,340] name[341,346] ,[346,347] delete[348,354] name[355,360] )[360,361] ;[361,362] }[364,365] name[367,374] .[374,375] name[375,378] ([378,379] delete[379,385] ([386,387] name[387,392] )[392,393] ,[393,394] name[395,400] )[400,401] ;[401,402] }[403,404] name[405,413] ([413,414] num[414,415] )[415,416] ;[416,417] comment[418,494|420,494|418,420]// ([495,496] function[496,504] ([505,506] )[506,507] {[508,509] name[511,518] .[518,519] name[519,522] ([522,523] delete[523,529] name[530,539] )[539,540] ;[540,541] }[542,543] )[543,544] ([544,545] )[545,546] ;[546,547] ([548,549] function[549,557] name[558,563] ([563,564] )[564,565] {[566,567] name[569,576] .[576,577] name[577,580] ([580,581] delete[581,587] name[588,593] ,[593,594] typeof[595,601] name[602,607] )[607,608] ;[608,609] }[610,611] )[611,612] ([612,613] )[613,614] ;[614,615] comment[616,676|618,676|616,618]// function[677,685] name[686,695] ([695,696] )[696,697] {[698,699] var[701,704] name[705,709] =[710,711] num[712,713] ;[713,714] name[716,720] ([720,721] string[721,723|722,722]="" )[723,724] ;[724,725] name[727,734] .[734,735] name[735,738] ([738,739] delete[739,745] name[746,750] ,[750,751] name[752,756] )[756,757] ;[757,758] }[759,760] name[761,770] ([770,771] )[771,772] ;[772,773] function[774,782] name[783,789] ([789,790] )[790,791] {[792,793] var[795,798] name[799,805] =[806,807] {[808,809] name[810,815] :[815,816] num[817,818] }[819,820] ;[820,821] with[823,827] ([828,829] name[829,835] )[835,836] name[837,844] .[844,845] name[845,848] ([848,849] delete[849,855] name[856,861] )[861,862] ;[862,863] name[865,872] .[872,873] name[873,876] ([876,877] name[877,883] .[883,884] name[884,889] )[889,890] ;[890,891] }[892,893] name[894,900] ([900,901] )[901,902] ;[902,903] name[904,914] .[914,915] name[915,920] =[921,922] num[923,924] ;[924,925] name[926,933] .[933,934] name[934,937] ([937,938] delete[938,944] name[945,950] ,[950,951] typeof[952,958] name[959,964] )[964,965] ;[965,966] end=967
```

## parses: tree

```
Program[0,967] sourceType="script"
  body[0]: VariableDeclaration[134,149] kind="var"
    declarations: VariableDeclarator[138,148]
      id: Identifier[138,143] name="count"
      init: Literal[146,148] value=10 raw="10"
  body[1]: FunctionDeclaration[150,210]
    id: Identifier[159,164] name="local"
    body: BlockStatement[167,210]
      body[0]: VariableDeclaration[170,180] kind="var"
        declarations: VariableDeclarator[174,179]
          id: Identifier[174,179] name="unset"
      body[1]: IfStatement[182,208]
        test: UnaryExpression[186,198] prefix operator="delete"
          argument: Identifier[193,198] name="unset"
        consequent: ExpressionStatement[200,208]
          expression: UpdateExpression[200,207] operator="--"
            argument: Identifier[200,205] name="count"
  body[2]: ExpressionStatement[211,219]
    expression: CallExpression[211,218]
      callee: Identifier[211,216] name="local"
  body[3]: ExpressionStatement[220,239]
    expression: CallExpression[220,238]
      callee: MemberExpression[220,231]
        object: Identifier[220,227] name="console"
        property: Identifier[228,231] name="log"
      arguments: Identifier[232,237] name="count"
  body[4]: FunctionDeclaration[240,404]
    id: Identifier[249,257] name="bindings"
    params: Identifier[258,263] name="param"
    body: BlockStatement[265,404]
      body[0]: VariableDeclaration[268,282] kind="var"
        declarations: VariableDeclarator[272,281]
          id: Identifier[272,277] name="value"
          init: Literal[280,281] value=2 raw="2"
      body[1]: TryStatement[284,365]
        block: BlockStatement[288,303]
          body: ThrowStatement[292,300]
            argument: Literal[298,299] value=1 raw="1"
        handler: CatchClause[304,365]
          param: Identifier[311,316] name="error"
          body: BlockStatement[318,365]
            body: ExpressionStatement[322,362]
              expression: CallExpression[322,361]
                callee: MemberExpression[322,333]
                  object: Identifier[322,329] name="console"
                  property: Identifier[330,333] name="log"
                arguments[0]: UnaryExpression[334,346] prefix operator="delete"
                  argument: Identifier[341,346] name="param"
                arguments[1]: UnaryExpression[348,360] prefix operator="delete"
                  argument: Identifier[355,360] name="error"
      body[2]: ExpressionStatement[367,402]
        expression: CallExpression[367,401]
          callee: MemberExpression[367,378]
            object: Identifier[367,374] name="console"
            property: Identifier[375,378] name="log"
          arguments[0]: UnaryExpression[379,393] prefix operator="delete"
            argument: Identifier[387,392] name="value"
          arguments[1]: Identifier[395,400] name="value"
  body[5]: ExpressionStatement[405,417]
    expression: CallExpression[405,416]
      callee: Identifier[405,413] name="bindings"
      arguments: Literal[414,415] value=5 raw="5"
  body[6]: ExpressionStatement[495,547]
    expression: CallExpression[495,546]
      callee: FunctionExpression[496,543]
        body: BlockStatement[508,543]
          body: ExpressionStatement[511,541]
            expression: CallExpression[511,540]
              callee: MemberExpression[511,522]
                object: Identifier[511,518] name="console"
                property: Identifier[519,522] name="log"
              arguments: UnaryExpression[523,539] prefix operator="delete"
                argument: Identifier[530,539] name="arguments"
  body[7]: ExpressionStatement[548,615]
    expression: CallExpression[548,614]
      callee: FunctionExpression[549,611]
        id: Identifier[558,563] name="named"
        body: BlockStatement[566,611]
          body: ExpressionStatement[569,609]
            expression: CallExpression[569,608]
              callee: MemberExpression[569,580]
                object: Identifier[569,576] name="console"
                property: Identifier[577,580] name="log"
              arguments[0]: UnaryExpression[581,593] prefix operator="delete"
                argument: Identifier[588,593] name="named"
              arguments[1]: UnaryExpression[595,607] prefix operator="typeof"
                argument: Identifier[602,607] name="named"
  body[8]: FunctionDeclaration[677,760]
    id: Identifier[686,695] name="evaluated"
    body: BlockStatement[698,760]
      body[0]: VariableDeclaration[701,714] kind="var"
        declarations: VariableDeclarator[705,713]
          id: Identifier[705,709] name="kept"
          init: Literal[712,713] value=1 raw="1"
      body[1]: ExpressionStatement[716,725]
        expression: CallExpression[716,724]
          callee: Identifier[716,720] name="eval"
          arguments: Literal[721,723] raw="\"\""
      body[2]: ExpressionStatement[727,758]
        expression: CallExpression[727,757]
          callee: MemberExpression[727,738]
            object: Identifier[727,734] name="console"
            property: Identifier[735,738] name="log"
          arguments[0]: UnaryExpression[739,750] prefix operator="delete"
            argument: Identifier[746,750] name="kept"
          arguments[1]: Identifier[752,756] name="kept"
  body[9]: ExpressionStatement[761,773]
    expression: CallExpression[761,772]
      callee: Identifier[761,770] name="evaluated"
  body[10]: FunctionDeclaration[774,893]
    id: Identifier[783,789] name="scoped"
    body: BlockStatement[792,893]
      body[0]: VariableDeclaration[795,821] kind="var"
        declarations: VariableDeclarator[799,820]
          id: Identifier[799,805] name="object"
          init: ObjectExpression[808,820]
            properties: Property[810,818] kind="init"
              key: Identifier[810,815] name="inner"
              value: Literal[817,818] value=1 raw="1"
      body[1]: WithStatement[823,863]
        object: Identifier[829,835] name="object"
        body: ExpressionStatement[837,863]
          expression: CallExpression[837,862]
            callee: MemberExpression[837,848]
              object: Identifier[837,844] name="console"
              property: Identifier[845,848] name="log"
            arguments: UnaryExpression[849,861] prefix operator="delete"
              argument: Identifier[856,861] name="inner"
      body[2]: ExpressionStatement[865,891]
        expression: CallExpression[865,890]
          callee: MemberExpression[865,876]
            object: Identifier[865,872] name="console"
            property: Identifier[873,876] name="log"
          arguments: MemberExpression[877,889]
            object: Identifier[877,883] name="object"
            property: Identifier[884,889] name="inner"
  body[11]: ExpressionStatement[894,903]
    expression: CallExpression[894,902]
      callee: Identifier[894,900] name="scoped"
  body[12]: ExpressionStatement[904,925]
    expression: AssignmentExpression[904,924] operator="="
      left: MemberExpression[904,920]
        object: Identifier[904,914] name="globalThis"
        property: Identifier[915,920] name="loose"
      right: Literal[923,924] value=1 raw="1"
  body[13]: ExpressionStatement[926,966]
    expression: CallExpression[926,965]
      callee: MemberExpression[926,937]
        object: Identifier[926,933] name="console"
        property: Identifier[934,937] name="log"
      arguments[0]: UnaryExpression[938,950] prefix operator="delete"
        argument: Identifier[945,950] name="loose"
      arguments[1]: UnaryExpression[952,964] prefix operator="typeof"
        argument: Identifier[959,964] name="loose"
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (6:5)
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var count=10;function local(){}local(),console.log(count);function bindings(param){try{throw 1}catch(error){console.log(!1,!1)}console.log(!1,2)}bindings(5),function(){console.log(!1)}(),function named(){console.log(!1,typeof named)}();function evaluated(){var kept=1;eval(""),console.log(delete kept,kept)}evaluated();function scoped(){var object={inner:1};with(object)console.log(delete inner);console.log(object.inner)}scoped(),globalThis.loose=1,console.log(delete loose,typeof loose);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var count=10;function local(){}local(),console.log(count);function bindings(param){try{throw 1}catch(error){console.log(!1,!1)}console.log(!1,2)}bindings(5),function(){console.log(!1)}(),function named(){console.log(!1,typeof named)}();function evaluated(){var kept=1;eval(""),console.log(delete kept,kept)}evaluated();function scoped(){var object={inner:1};with(object)console.log(delete inner);console.log(object.inner)}scoped(),globalThis.loose=1,console.log(delete loose,typeof loose);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":false,"sourceType":"script"}: code

```
var count=10;function local(){}local(),console.log(count);function bindings(param){try{throw 1}catch(error){console.log(!1,!1)}console.log(!1,2)}bindings(5),function(){console.log(!1)}(),function named(){console.log(!1,typeof named)}();function evaluated(){var kept=1;eval(""),console.log(delete kept,kept)}evaluated();function scoped(){var object={inner:1};with(object)console.log(delete inner);console.log(object.inner)}scoped(),globalThis.loose=1,console.log(delete loose,typeof loose);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"module":false,"sourceType":"script"}: code

```
var count=10;function local(){}local(),console.log(count);function bindings(e){try{throw 1}catch(o){console.log(!1,!1)}console.log(!1,2)}bindings(5),function(){console.log(!1)}(),function e(){console.log(!1,typeof e)}();function evaluated(){var kept=1;eval(""),console.log(delete kept,kept)}evaluated();function scoped(){var e={inner:1};with(e)console.log(delete inner);console.log(e.inner)}scoped(),globalThis.loose=1,console.log(delete loose,typeof loose);
```
