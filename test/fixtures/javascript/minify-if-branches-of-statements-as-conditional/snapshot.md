## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,28] ([28,29] name[29,32] ,[32,33] name[34,38] )[38,39] {[40,41] var[43,46] name[47,50] ;[50,51] if[53,55] ([56,57] name[57,60] .[60,61] name[61,67] )[67,68] {[69,70] name[73,76] =[77,78] name[79,82] .[82,83] name[83,89] ([89,90] name[90,94] )[94,95] ;[95,96] }[98,99] else[100,104] {[105,106] name[109,112] =[113,114] {[115,116] name[117,121] :[121,122] name[123,127] }[128,129] ;[129,130] name[133,136] .[136,137] name[137,142] =[143,144] string[145,152|146,151]="false" ;[152,153] name[156,159] .[159,160] name[160,164] ([164,165] name[165,168] .[168,169] name[169,173] )[173,174] ;[174,175] }[177,178] return[180,186] name[187,190] ;[190,191] }[192,193] function[194,202] name[203,210] ([210,211] )[211,212] {[213,214] }[214,215] function[216,224] name[225,228] ([228,229] name[229,233] )[233,234] {[235,236] if[238,240] ([241,242] name[242,246] )[246,247] {[248,249] name[252,259] ([259,260] )[260,261] ;[261,262] name[265,268] .[268,269] name[269,273] ([273,274] string[274,278|275,277]="on" )[278,279] ;[279,280] }[282,283] else[284,288] {[289,290] name[293,296] .[296,297] name[297,301] ([301,302] string[302,307|303,306]="off" )[307,308] ;[308,309] name[312,315] .[315,316] name[316,320] ([320,321] name[321,325] )[325,326] ;[326,327] }[329,330] }[331,332] name[333,336] ([336,337] num[337,338] )[338,339] ;[339,340] name[341,344] ([344,345] num[345,346] )[346,347] ;[347,348] name[349,356] .[356,357] name[357,360] ([360,361] name[361,366] ([366,367] {[367,368] }[368,369] ,[369,370] string[371,374|372,373]="d" )[374,375] ,[375,376] name[377,382] ([382,383] {[383,384] name[385,391] :[391,392] name[393,399] }[400,401] ,[401,402] num[403,404] )[404,405] ,[405,406] name[407,410] .[410,411] name[411,415] ([415,416] )[416,417] )[417,418] ;[418,419] end=420
```

## parses: tree

```
Program[0,420] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,193]
    id: Identifier[23,28] name="parse"
    params[0]: Identifier[29,32] name="win"
    params[1]: Identifier[34,38] name="data"
    body: BlockStatement[40,193]
      body[0]: VariableDeclaration[43,51] kind="var"
        declarations: VariableDeclarator[47,50]
          id: Identifier[47,50] name="xml"
      body[1]: IfStatement[53,178]
        test: MemberExpression[57,67]
          object: Identifier[57,60] name="win"
          property: Identifier[61,67] name="parser"
        consequent: BlockStatement[69,99]
          body: ExpressionStatement[73,96]
            expression: AssignmentExpression[73,95] operator="="
              left: Identifier[73,76] name="xml"
              right: CallExpression[79,95]
                callee: MemberExpression[79,89]
                  object: Identifier[79,82] name="win"
                  property: Identifier[83,89] name="parser"
                arguments: Identifier[90,94] name="data"
        alternate: BlockStatement[105,178]
          body[0]: ExpressionStatement[109,130]
            expression: AssignmentExpression[109,129] operator="="
              left: Identifier[109,112] name="xml"
              right: ObjectExpression[115,129]
                properties: Property[117,127] kind="init"
                  key: Identifier[117,121] name="data"
                  value: Identifier[123,127] name="data"
          body[1]: ExpressionStatement[133,153]
            expression: AssignmentExpression[133,152] operator="="
              left: MemberExpression[133,142]
                object: Identifier[133,136] name="xml"
                property: Identifier[137,142] name="async"
              right: Literal[145,152] value="false" raw="\"false\""
          body[2]: ExpressionStatement[156,175]
            expression: CallExpression[156,174]
              callee: MemberExpression[156,164]
                object: Identifier[156,159] name="log"
                property: Identifier[160,164] name="push"
              arguments: MemberExpression[165,173]
                object: Identifier[165,168] name="xml"
                property: Identifier[169,173] name="data"
      body[2]: ReturnStatement[180,191]
        argument: Identifier[187,190] name="xml"
  body[2]: FunctionDeclaration[194,215]
    id: Identifier[203,210] name="nothing"
    body: BlockStatement[213,215]
  body[3]: FunctionDeclaration[216,332]
    id: Identifier[225,228] name="run"
    params: Identifier[229,233] name="flag"
    body: BlockStatement[235,332]
      body: IfStatement[238,330]
        test: Identifier[242,246] name="flag"
        consequent: BlockStatement[248,283]
          body[0]: ExpressionStatement[252,262]
            expression: CallExpression[252,261]
              callee: Identifier[252,259] name="nothing"
          body[1]: ExpressionStatement[265,280]
            expression: CallExpression[265,279]
              callee: MemberExpression[265,273]
                object: Identifier[265,268] name="log"
                property: Identifier[269,273] name="push"
              arguments: Literal[274,278] value="on" raw="\"on\""
        alternate: BlockStatement[289,330]
          body[0]: ExpressionStatement[293,309]
            expression: CallExpression[293,308]
              callee: MemberExpression[293,301]
                object: Identifier[293,296] name="log"
                property: Identifier[297,301] name="push"
              arguments: Literal[302,307] value="off" raw="\"off\""
          body[1]: ExpressionStatement[312,327]
            expression: CallExpression[312,326]
              callee: MemberExpression[312,320]
                object: Identifier[312,315] name="log"
                property: Identifier[316,320] name="push"
              arguments: Identifier[321,325] name="flag"
  body[4]: ExpressionStatement[333,340]
    expression: CallExpression[333,339]
      callee: Identifier[333,336] name="run"
      arguments: Literal[337,338] value=1 raw="1"
  body[5]: ExpressionStatement[341,348]
    expression: CallExpression[341,347]
      callee: Identifier[341,344] name="run"
      arguments: Literal[345,346] value=0 raw="0"
  body[6]: ExpressionStatement[349,419]
    expression: CallExpression[349,418]
      callee: MemberExpression[349,360]
        object: Identifier[349,356] name="console"
        property: Identifier[357,360] name="log"
      arguments[0]: CallExpression[361,375]
        callee: Identifier[361,366] name="parse"
        arguments[0]: ObjectExpression[367,369]
        arguments[1]: Literal[371,374] value="d" raw="\"d\""
      arguments[1]: CallExpression[377,405]
        callee: Identifier[377,382] name="parse"
        arguments[0]: ObjectExpression[383,401]
          properties: Property[385,399] kind="init"
            key: Identifier[385,391] name="parser"
            value: Identifier[393,399] name="String"
        arguments[1]: Literal[403,404] value=1 raw="1"
      arguments[2]: CallExpression[407,417]
        callee: MemberExpression[407,415]
          object: Identifier[407,410] name="log"
          property: Identifier[411,415] name="join"
```

## prints {"mode":"minify"}: code

```
var log=[];function parse(win,data){var xml;if(win.parser){xml=win.parser(data)}else{xml={data:data};xml.async="false";log.push(xml.data)}return xml}function nothing(){}function run(flag){if(flag){nothing();log.push("on")}else{log.push("off");log.push(flag)}}run(1);run(0);console.log(parse({},"d"),parse({parser:String},1),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function parse(win,data){var xml;return win.parser?xml=win.parser(data):(xml={data:data},xml.async="false",log.push(xml.data)),xml}function nothing(){}function run(flag){flag?(nothing(),log.push("on")):(log.push("off"),log.push(flag))}run(1),run(0),console.log(parse({},"d"),parse({parser:String},1),log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function parse(win,data){var xml;return win.parser?xml=win.parser(data):(xml={data},xml.async=`false`,log.push(xml.data)),xml}function nothing(){}function run(flag){flag?(nothing(),log.push(`on`)):(log.push(`off`),log.push(flag))}run(1),run(0),console.log(parse({},`d`),parse({parser:String},1),log.join());
```
