## tokenizes: tokens

```
comment[0,77|2,77|0,2]// comment[78,156|80,156|78,80]// var[157,160] name[161,164] =[165,166] [[167,168] ][168,169] ;[169,170] function[171,179] name[180,186] ([186,187] name[187,191] )[191,192] {[193,194] name[196,199] .[199,200] name[200,204] ([204,205] name[205,209] )[209,210] ;[210,211] return[213,219] {[220,221] name[222,229] :[229,230] num[231,232] }[233,234] ;[234,235] }[236,237] function[238,246] name[247,252] ([252,253] name[253,259] )[259,260] {[261,262] with[264,268] ([269,270] name[270,276] ([276,277] string[277,284|278,283]="local" )[284,285] )[285,286] name[287,293] ;[293,294] }[295,296] function[297,305] name[306,316] ([316,317] )[317,318] {[319,320] with[322,326] ([327,328] name[328,334] ([334,335] string[335,347|336,346]="undeclared" )[347,348] )[348,349] name[350,357] ;[357,358] }[359,360] name[361,366] ([366,367] num[367,368] )[368,369] ;[369,370] name[371,376] ([376,377] num[377,378] )[378,379] ;[379,380] name[381,391] ([391,392] )[392,393] ;[393,394] name[395,405] ([405,406] )[406,407] ;[407,408] name[409,416] .[416,417] name[417,420] ([420,421] name[421,424] .[424,425] name[425,429] ([429,430] )[430,431] )[431,432] ;[432,433] end=434
```

## parses: tree

```
Program[0,434] sourceType="script"
  body[0]: VariableDeclaration[157,170] kind="var"
    declarations: VariableDeclarator[161,169]
      id: Identifier[161,164] name="log"
      init: ArrayExpression[167,169]
  body[1]: FunctionDeclaration[171,237]
    id: Identifier[180,186] name="object"
    params: Identifier[187,191] name="name"
    body: BlockStatement[193,237]
      body[0]: ExpressionStatement[196,211]
        expression: CallExpression[196,210]
          callee: MemberExpression[196,204]
            object: Identifier[196,199] name="log"
            property: Identifier[200,204] name="push"
          arguments: Identifier[205,209] name="name"
      body[1]: ReturnStatement[213,235]
        argument: ObjectExpression[220,234]
          properties: Property[222,232] kind="init"
            key: Identifier[222,229] name="missing"
            value: Literal[231,232] value=1 raw="1"
  body[2]: FunctionDeclaration[238,296]
    id: Identifier[247,252] name="local"
    params: Identifier[253,259] name="unread"
    body: BlockStatement[261,296]
      body: WithStatement[264,294]
        object: CallExpression[270,285]
          callee: Identifier[270,276] name="object"
          arguments: Literal[277,284] value="local" raw="\"local\""
        body: ExpressionStatement[287,294]
          expression: Identifier[287,293] name="unread"
  body[3]: FunctionDeclaration[297,360]
    id: Identifier[306,316] name="undeclared"
    body: BlockStatement[319,360]
      body: WithStatement[322,358]
        object: CallExpression[328,348]
          callee: Identifier[328,334] name="object"
          arguments: Literal[335,347] value="undeclared" raw="\"undeclared\""
        body: ExpressionStatement[350,358]
          expression: Identifier[350,357] name="missing"
  body[4]: ExpressionStatement[361,370]
    expression: CallExpression[361,369]
      callee: Identifier[361,366] name="local"
      arguments: Literal[367,368] value=1 raw="1"
  body[5]: ExpressionStatement[371,380]
    expression: CallExpression[371,379]
      callee: Identifier[371,376] name="local"
      arguments: Literal[377,378] value=2 raw="2"
  body[6]: ExpressionStatement[381,394]
    expression: CallExpression[381,393]
      callee: Identifier[381,391] name="undeclared"
  body[7]: ExpressionStatement[395,408]
    expression: CallExpression[395,407]
      callee: Identifier[395,405] name="undeclared"
  body[8]: ExpressionStatement[409,433]
    expression: CallExpression[409,432]
      callee: MemberExpression[409,420]
        object: Identifier[409,416] name="console"
        property: Identifier[417,420] name="log"
      arguments: CallExpression[421,431]
        callee: MemberExpression[421,429]
          object: Identifier[421,424] name="log"
          property: Identifier[425,429] name="join"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (9:1)
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{},"mangle":false}: code

```
var log=[];function object(name){return log.push(name),{missing:1}}function local(unread){with(object("local"))unread}function undeclared(){with(object("undeclared"))missing}local(1),local(2),undeclared(),undeclared(),console.log(log.join());
```
