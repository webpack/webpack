## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,33] )[33,34] {[35,36] if[38,40] ([41,42] name[42,47] .[47,48] name[48,51] )[51,52] return[53,59] name[60,65] .[65,66] name[66,71] ;[71,72] name[74,79] .[79,80] name[80,83] =[84,85] true[86,90] ;[90,91] name[93,98] .[98,99] name[99,104] =[105,106] name[107,110] .[110,111] name[111,117] ;[117,118] name[120,123] .[123,124] name[124,128] ([128,129] string[129,134|130,133]="ran" )[134,135] ;[135,136] return[138,144] name[145,150] .[150,151] name[151,156] ;[156,157] }[158,159] function[160,168] name[169,175] ([175,176] name[176,180] )[180,181] {[182,183] if[185,187] ([188,189] name[189,193] .[193,194] name[194,200] </>/<=/>=[201,202] num[203,204] )[204,205] return[206,212] name[213,217] .[217,218] name[218,224] ;[224,225] name[227,231] .[231,232] name[232,236] ([236,237] num[237,238] )[238,239] ;[239,240] return[242,248] name[249,253] .[253,254] name[254,260] ;[260,261] }[262,263] function[264,272] name[273,280] ([280,281] name[281,286] ,[286,287] name[288,292] )[292,293] {[294,295] if[297,299] ([300,301] name[301,305] )[305,306] return[307,313] name[314,319] .[319,320] name[320,325] ;[325,326] name[328,333] .[333,334] name[334,339] =[340,341] name[342,346] ?[347,348] num[349,350] :[351,352] num[353,354] ;[354,355] return[357,363] name[364,369] .[369,370] name[370,375] ;[375,376] }[377,378] var[379,382] name[383,388] =[389,390] {[391,392] }[392,393] ;[393,394] name[395,399] ([399,400] name[400,405] )[405,406] ;[406,407] name[408,412] ([412,413] name[413,418] )[418,419] ;[419,420] name[421,428] .[428,429] name[429,432] ([432,433] name[433,438] .[438,439] name[439,444] ,[444,445] name[446,452] ([452,453] [[453,454] num[454,455] ,[455,456] num[457,458] ][458,459] )[459,460] ,[460,461] name[462,468] ([468,469] [[469,470] num[470,471] ][471,472] )[472,473] ,[473,474] name[475,482] ([482,483] {[483,484] name[485,490] :[490,491] num[492,493] }[494,495] ,[495,496] num[497,498] )[498,499] ,[499,500] name[501,508] ([508,509] {[509,510] }[510,511] ,[511,512] num[513,514] )[514,515] ,[515,516] name[517,520] .[520,521] name[521,525] ([525,526] )[526,527] )[527,528] ;[528,529] end=530
```

## parses: tree

```
Program[0,530] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,159]
    id: Identifier[23,27] name="once"
    params: Identifier[28,33] name="state"
    body: BlockStatement[35,159]
      body[0]: IfStatement[38,72]
        test: MemberExpression[42,51]
          object: Identifier[42,47] name="state"
          property: Identifier[48,51] name="ran"
        consequent: ReturnStatement[53,72]
          argument: MemberExpression[60,71]
            object: Identifier[60,65] name="state"
            property: Identifier[66,71] name="value"
      body[1]: ExpressionStatement[74,91]
        expression: AssignmentExpression[74,90] operator="="
          left: MemberExpression[74,83]
            object: Identifier[74,79] name="state"
            property: Identifier[80,83] name="ran"
          right: Literal[86,90] value=true raw="true"
      body[2]: ExpressionStatement[93,118]
        expression: AssignmentExpression[93,117] operator="="
          left: MemberExpression[93,104]
            object: Identifier[93,98] name="state"
            property: Identifier[99,104] name="value"
          right: MemberExpression[107,117]
            object: Identifier[107,110] name="log"
            property: Identifier[111,117] name="length"
      body[3]: ExpressionStatement[120,136]
        expression: CallExpression[120,135]
          callee: MemberExpression[120,128]
            object: Identifier[120,123] name="log"
            property: Identifier[124,128] name="push"
          arguments: Literal[129,134] value="ran" raw="\"ran\""
      body[4]: ReturnStatement[138,157]
        argument: MemberExpression[145,156]
          object: Identifier[145,150] name="state"
          property: Identifier[151,156] name="value"
  body[2]: FunctionDeclaration[160,263]
    id: Identifier[169,175] name="single"
    params: Identifier[176,180] name="list"
    body: BlockStatement[182,263]
      body[0]: IfStatement[185,225]
        test: BinaryExpression[189,204] operator=">"
          left: MemberExpression[189,200]
            object: Identifier[189,193] name="list"
            property: Identifier[194,200] name="length"
          right: Literal[203,204] value=1 raw="1"
        consequent: ReturnStatement[206,225]
          argument: MemberExpression[213,224]
            object: Identifier[213,217] name="list"
            property: Identifier[218,224] name="length"
      body[1]: ExpressionStatement[227,240]
        expression: CallExpression[227,239]
          callee: MemberExpression[227,236]
            object: Identifier[227,231] name="list"
            property: Identifier[232,236] name="push"
          arguments: Literal[237,238] value=0 raw="0"
      body[2]: ReturnStatement[242,261]
        argument: MemberExpression[249,260]
          object: Identifier[249,253] name="list"
          property: Identifier[254,260] name="length"
  body[3]: FunctionDeclaration[264,378]
    id: Identifier[273,280] name="wrapped"
    params[0]: Identifier[281,286] name="state"
    params[1]: Identifier[288,292] name="flag"
    body: BlockStatement[294,378]
      body[0]: IfStatement[297,326]
        test: Identifier[301,305] name="flag"
        consequent: ReturnStatement[307,326]
          argument: MemberExpression[314,325]
            object: Identifier[314,319] name="state"
            property: Identifier[320,325] name="count"
      body[1]: ExpressionStatement[328,355]
        expression: AssignmentExpression[328,354] operator="="
          left: MemberExpression[328,339]
            object: Identifier[328,333] name="state"
            property: Identifier[334,339] name="count"
          right: ConditionalExpression[342,354]
            test: Identifier[342,346] name="flag"
            consequent: Literal[349,350] value=1 raw="1"
            alternate: Literal[353,354] value=2 raw="2"
      body[2]: ReturnStatement[357,376]
        argument: MemberExpression[364,375]
          object: Identifier[364,369] name="state"
          property: Identifier[370,375] name="count"
  body[4]: VariableDeclaration[379,394] kind="var"
    declarations: VariableDeclarator[383,393]
      id: Identifier[383,388] name="state"
      init: ObjectExpression[391,393]
  body[5]: ExpressionStatement[395,407]
    expression: CallExpression[395,406]
      callee: Identifier[395,399] name="once"
      arguments: Identifier[400,405] name="state"
  body[6]: ExpressionStatement[408,420]
    expression: CallExpression[408,419]
      callee: Identifier[408,412] name="once"
      arguments: Identifier[413,418] name="state"
  body[7]: ExpressionStatement[421,529]
    expression: CallExpression[421,528]
      callee: MemberExpression[421,432]
        object: Identifier[421,428] name="console"
        property: Identifier[429,432] name="log"
      arguments[0]: MemberExpression[433,444]
        object: Identifier[433,438] name="state"
        property: Identifier[439,444] name="value"
      arguments[1]: CallExpression[446,460]
        callee: Identifier[446,452] name="single"
        arguments: ArrayExpression[453,459]
          elements[0]: Literal[454,455] value=1 raw="1"
          elements[1]: Literal[457,458] value=2 raw="2"
      arguments[2]: CallExpression[462,473]
        callee: Identifier[462,468] name="single"
        arguments: ArrayExpression[469,472]
          elements: Literal[470,471] value=1 raw="1"
      arguments[3]: CallExpression[475,499]
        callee: Identifier[475,482] name="wrapped"
        arguments[0]: ObjectExpression[483,495]
          properties: Property[485,493] kind="init"
            key: Identifier[485,490] name="count"
            value: Literal[492,493] value=5 raw="5"
        arguments[1]: Literal[497,498] value=1 raw="1"
      arguments[4]: CallExpression[501,515]
        callee: Identifier[501,508] name="wrapped"
        arguments[0]: ObjectExpression[509,511]
        arguments[1]: Literal[513,514] value=0 raw="0"
      arguments[5]: CallExpression[517,527]
        callee: MemberExpression[517,525]
          object: Identifier[517,520] name="log"
          property: Identifier[521,525] name="join"
```

## prints {"mode":"minify"}: code

```
var log=[];function once(state){if(state.ran)return state.value;state.ran=true;state.value=log.length;log.push("ran");return state.value}function single(list){if(list.length>1)return list.length;list.push(0);return list.length}function wrapped(state,flag){if(flag)return state.count;state.count=flag?1:2;return state.count}var state={};once(state);once(state);console.log(state.value,single([1,2]),single([1]),wrapped({count:5},1),wrapped({},0),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function once(state){return state.ran||(state.ran=!0,state.value=log.length,log.push("ran")),state.value}function single(list){return list.length>1||list.push(0),list.length}function wrapped(state,flag){return flag||(state.count=flag?1:2),state.count}var state={};once(state),once(state),console.log(state.value,single([1,2]),single([1]),wrapped({count:5},1),wrapped({},0),log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function once(state){return state.ran||(state.ran=!0,state.value=log.length,log.push(`ran`)),state.value}function single(list){return list.length>1||list.push(0),list.length}function wrapped(state,flag){return flag||(state.count=flag?1:2),state.count}var state={};once(state),once(state),console.log(state.value,single([1,2]),single([1]),wrapped({count:5},1),wrapped({},0),log.join());
```
