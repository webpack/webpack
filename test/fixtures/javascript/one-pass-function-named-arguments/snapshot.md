## tokenizes: tokens

```
comment[0,85|2,85|0,2]// function[86,94] name[95,103] ([103,104] )[104,105] {[106,107] function[109,117] name[118,127] ([127,128] )[128,129] {[130,131] }[131,132] return[134,140] typeof[141,147] name[148,157] ;[157,158] }[159,160] function[161,169] name[170,174] ([174,175] name[175,176] )[176,177] {[178,179] var[181,184] name[185,190] =[191,192] name[193,202] [[202,203] num[203,204] ][204,205] ;[205,206] function[208,216] name[217,226] ([226,227] )[227,228] {[229,230] }[230,231] return[233,239] [[240,241] name[241,246] ,[246,247] name[248,249] ][249,250] ;[250,251] }[252,253] function[254,262] name[263,268] ([268,269] name[269,278] )[278,279] {[280,281] function[283,291] name[292,301] ([301,302] )[302,303] {[304,305] }[305,306] return[308,314] typeof[315,321] name[322,331] ;[331,332] }[333,334] function[335,343] name[344,347] ([347,348] )[348,349] {[350,351] name[353,362] =[363,364] num[365,366] ;[366,367] function[369,377] name[378,387] ([387,388] )[388,389] {[390,391] }[391,392] return[394,400] typeof[401,407] name[408,417] ;[417,418] }[419,420] function[421,429] name[430,440] ([440,441] )[441,442] {[443,444] var[446,449] name[450,459] ;[459,460] function[462,470] name[471,480] ([480,481] )[481,482] {[483,484] }[484,485] return[487,493] typeof[494,500] name[501,510] ;[510,511] }[512,513] function[514,522] name[523,529] ([529,530] )[530,531] {[532,533] {[535,536] function[539,547] name[548,557] ([557,558] )[558,559] {[560,561] }[561,562] }[564,565] return[567,573] typeof[574,580] name[581,590] ;[590,591] }[592,593] comment[594,644|596,644|594,596]// function[645,653] name[654,663] ([663,664] name[664,665] =[666,667] name[668,677] )[677,678] {[679,680] function[682,690] name[691,700] ([700,701] )[701,702] {[703,704] }[704,705] return[707,713] name[714,715] .[715,716] name[716,722] ;[722,723] }[724,725] name[726,733] .[733,734] name[734,737] ([737,738] name[738,746] ([746,747] )[747,748] ,[748,749] name[750,754] ([754,755] num[755,756] )[756,757] ,[757,758] name[759,764] ([764,765] num[765,766] )[766,767] ,[767,768] name[769,772] ([772,773] )[773,774] ,[774,775] name[776,786] ([786,787] )[787,788] ,[788,789] name[790,796] ([796,797] )[797,798] )[798,799] ;[799,800] name[801,808] .[808,809] name[809,812] ([812,813] name[813,822] ([822,823] )[823,824] ,[824,825] name[826,835] ([835,836] void[836,840] num[841,842] ,[842,843] num[844,845] )[845,846] )[846,847] ;[847,848] end=849
```

## parses: tree

```
Program[0,849] sourceType="script"
  body[0]: FunctionDeclaration[86,160]
    id: Identifier[95,103] name="declared"
    body: BlockStatement[106,160]
      body[0]: FunctionDeclaration[109,132]
        id: Identifier[118,127] name="arguments"
        body: BlockStatement[130,132]
      body[1]: ReturnStatement[134,158]
        argument: UnaryExpression[141,157] prefix operator="typeof"
          argument: Identifier[148,157] name="arguments"
  body[1]: FunctionDeclaration[161,253]
    id: Identifier[170,174] name="read"
    params: Identifier[175,176] name="a"
    body: BlockStatement[178,253]
      body[0]: VariableDeclaration[181,206] kind="var"
        declarations: VariableDeclarator[185,205]
          id: Identifier[185,190] name="first"
          init: MemberExpression[193,205] computed
            object: Identifier[193,202] name="arguments"
            property: Literal[203,204] value=0 raw="0"
      body[1]: FunctionDeclaration[208,231]
        id: Identifier[217,226] name="arguments"
        body: BlockStatement[229,231]
      body[2]: ReturnStatement[233,251]
        argument: ArrayExpression[240,250]
          elements[0]: Identifier[241,246] name="first"
          elements[1]: Identifier[248,249] name="a"
  body[2]: FunctionDeclaration[254,334]
    id: Identifier[263,268] name="param"
    params: Identifier[269,278] name="arguments"
    body: BlockStatement[280,334]
      body[0]: FunctionDeclaration[283,306]
        id: Identifier[292,301] name="arguments"
        body: BlockStatement[304,306]
      body[1]: ReturnStatement[308,332]
        argument: UnaryExpression[315,331] prefix operator="typeof"
          argument: Identifier[322,331] name="arguments"
  body[3]: FunctionDeclaration[335,420]
    id: Identifier[344,347] name="set"
    body: BlockStatement[350,420]
      body[0]: ExpressionStatement[353,367]
        expression: AssignmentExpression[353,366] operator="="
          left: Identifier[353,362] name="arguments"
          right: Literal[365,366] value=2 raw="2"
      body[1]: FunctionDeclaration[369,392]
        id: Identifier[378,387] name="arguments"
        body: BlockStatement[390,392]
      body[2]: ReturnStatement[394,418]
        argument: UnaryExpression[401,417] prefix operator="typeof"
          argument: Identifier[408,417] name="arguments"
  body[4]: FunctionDeclaration[421,513]
    id: Identifier[430,440] name="redeclared"
    body: BlockStatement[443,513]
      body[0]: VariableDeclaration[446,460] kind="var"
        declarations: VariableDeclarator[450,459]
          id: Identifier[450,459] name="arguments"
      body[1]: FunctionDeclaration[462,485]
        id: Identifier[471,480] name="arguments"
        body: BlockStatement[483,485]
      body[2]: ReturnStatement[487,511]
        argument: UnaryExpression[494,510] prefix operator="typeof"
          argument: Identifier[501,510] name="arguments"
  body[5]: FunctionDeclaration[514,593]
    id: Identifier[523,529] name="nested"
    body: BlockStatement[532,593]
      body[0]: BlockStatement[535,565]
        body: FunctionDeclaration[539,562]
          id: Identifier[548,557] name="arguments"
          body: BlockStatement[560,562]
      body[1]: ReturnStatement[567,591]
        argument: UnaryExpression[574,590] prefix operator="typeof"
          argument: Identifier[581,590] name="arguments"
  body[6]: FunctionDeclaration[645,725]
    id: Identifier[654,663] name="defaulted"
    params: AssignmentPattern[664,677]
      left: Identifier[664,665] name="a"
      right: Identifier[668,677] name="arguments"
    body: BlockStatement[679,725]
      body[0]: FunctionDeclaration[682,705]
        id: Identifier[691,700] name="arguments"
        body: BlockStatement[703,705]
      body[1]: ReturnStatement[707,723]
        argument: MemberExpression[714,722]
          object: Identifier[714,715] name="a"
          property: Identifier[716,722] name="length"
  body[7]: ExpressionStatement[726,800]
    expression: CallExpression[726,799]
      callee: MemberExpression[726,737]
        object: Identifier[726,733] name="console"
        property: Identifier[734,737] name="log"
      arguments[0]: CallExpression[738,748]
        callee: Identifier[738,746] name="declared"
      arguments[1]: CallExpression[750,757]
        callee: Identifier[750,754] name="read"
        arguments: Literal[755,756] value=1 raw="1"
      arguments[2]: CallExpression[759,767]
        callee: Identifier[759,764] name="param"
        arguments: Literal[765,766] value=1 raw="1"
      arguments[3]: CallExpression[769,774]
        callee: Identifier[769,772] name="set"
      arguments[4]: CallExpression[776,788]
        callee: Identifier[776,786] name="redeclared"
      arguments[5]: CallExpression[790,798]
        callee: Identifier[790,796] name="nested"
  body[8]: ExpressionStatement[801,848]
    expression: CallExpression[801,847]
      callee: MemberExpression[801,812]
        object: Identifier[801,808] name="console"
        property: Identifier[809,812] name="log"
      arguments[0]: CallExpression[813,824]
        callee: Identifier[813,822] name="defaulted"
      arguments[1]: CallExpression[826,846]
        callee: Identifier[826,835] name="defaulted"
        arguments[0]: UnaryExpression[836,842] prefix operator="void"
          argument: Literal[841,842] value=0 raw="0"
        arguments[1]: Literal[844,845] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
throws: Binding arguments in strict mode (3:10)
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function declared(){return"function"}function read(a){var first=function(){}[0];return[first,a]}function param(arguments){function arguments(){}return typeof arguments}function set(){arguments=2;function arguments(){}return typeof arguments}function redeclared(){var arguments;function arguments(){}return typeof arguments}function nested(){{function arguments(){}}return typeof arguments}function defaulted(a=arguments){function arguments(){}return a.length}console.log(declared(),read(1),param(1),set(),redeclared(),nested()),console.log(defaulted(),defaulted(void 0,2));
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":true}: code

```
function defaulted(n=arguments){function arguments(){}return n.length}console.log("function",function(n){var e=function(){}[0];return[e,n]}(1),function(arguments){function arguments(){}return typeof arguments}(1),function(){arguments=2;function arguments(){}return typeof arguments}(),function(){var arguments;function arguments(){}return typeof arguments}(),function(){{function arguments(){}}return typeof arguments}()),console.log(defaulted(),defaulted(void 0,2));
```
