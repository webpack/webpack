## tokenizes: tokens

```
comment[0,69|2,69|0,2]// comment[70,140|72,140|70,72]// function[141,149] name[150,156] ([156,157] )[157,158] {[159,160] [[162,163] ...[163,166] name[166,175] ][175,176] ;[176,177] return[179,185] string[186,194|187,193]="spread" ;[194,195] }[196,197] function[198,206] name[207,212] ([212,213] )[213,214] {[215,216] [[218,219] ...[219,222] name[222,231] ,[231,232] name[233,236] ([236,237] string[237,244|238,243]="after" )[244,245] ][245,246] ;[246,247] return[249,255] string[256,263|257,262]="after" ;[263,264] }[265,266] comment[267,341|269,341|267,269]// comment[342,368|344,368|342,344]// function[369,377] name[378,386] ([386,387] )[387,388] {[389,390] name[392,401] [[401,402] name[402,408] .[408,409] name[409,417] ][417,418] =[419,420] function[421,429] ([430,431] )[431,432] {[433,434] throw[437,442] new[443,446] name[447,452] ([452,453] string[453,463|454,462]="replaced" )[463,464] ;[464,465] }[467,468] ;[468,469] [[471,472] ...[472,475] name[475,484] ][484,485] ;[485,486] return[488,494] string[495,505|496,504]="replaced" ;[505,506] }[507,508] function[509,517] name[518,526] ([526,527] )[527,528] {[529,530] var[532,535] name[536,545] =[546,547] {[548,549] name[550,556] :[556,557] num[558,559] ,[559,560] num[561,562] :[562,563] string[564,569|565,568]="own" }[570,571] ;[571,572] [[574,575] ...[575,578] name[578,583] .[583,584] name[584,588] ([588,589] name[589,598] )[598,599] ][599,600] ;[600,601] return[603,609] [[610,611] ...[611,614] name[614,623] ][623,624] ;[624,625] }[626,627] function[628,636] name[637,640] ([640,641] name[641,646] )[646,647] {[648,649] name[651,658] .[658,659] name[659,662] ([662,663] name[663,668] )[668,669] ;[669,670] return[672,678] name[679,684] ;[684,685] }[686,687] name[688,695] .[695,696] name[696,699] ([699,700] name[700,706] ([706,707] num[707,708] ,[708,709] num[710,711] )[711,712] ,[712,713] name[714,719] ([719,720] num[720,721] )[721,722] )[722,723] ;[723,724] for[725,728] ([729,730] const[730,735] name[736,740] name[741,743] [[744,745] name[745,753] ,[753,754] name[755,763] ][763,764] )[764,765] {[766,767] try[769,772] {[773,774] name[777,784] .[784,785] name[785,788] ([788,789] name[789,793] ([793,794] num[794,795] )[795,796] )[796,797] ;[797,798] }[800,801] catch[802,807] ([808,809] name[809,814] )[814,815] {[816,817] name[820,827] .[827,828] name[828,831] ([831,832] name[832,837] .[837,838] name[838,842] ,[842,843] name[844,849] .[849,850] name[850,857] )[857,858] ;[858,859] }[861,862] }[863,864] end=865
```

## parses: tree

```
Program[0,865] sourceType="script"
  body[0]: FunctionDeclaration[141,197]
    id: Identifier[150,156] name="spread"
    body: BlockStatement[159,197]
      body[0]: ExpressionStatement[162,177]
        expression: ArrayExpression[162,176]
          elements: SpreadElement[163,175]
            argument: Identifier[166,175] name="arguments"
      body[1]: ReturnStatement[179,195]
        argument: Literal[186,194] value="spread" raw="\"spread\""
  body[1]: FunctionDeclaration[198,266]
    id: Identifier[207,212] name="after"
    body: BlockStatement[215,266]
      body[0]: ExpressionStatement[218,247]
        expression: ArrayExpression[218,246]
          elements[0]: SpreadElement[219,231]
            argument: Identifier[222,231] name="arguments"
          elements[1]: CallExpression[233,245]
            callee: Identifier[233,236] name="run"
            arguments: Literal[237,244] value="after" raw="\"after\""
      body[1]: ReturnStatement[249,264]
        argument: Literal[256,263] value="after" raw="\"after\""
  body[2]: FunctionDeclaration[369,508]
    id: Identifier[378,386] name="replaced"
    body: BlockStatement[389,508]
      body[0]: ExpressionStatement[392,469]
        expression: AssignmentExpression[392,468] operator="="
          left: MemberExpression[392,418] computed
            object: Identifier[392,401] name="arguments"
            property: MemberExpression[402,417]
              object: Identifier[402,408] name="Symbol"
              property: Identifier[409,417] name="iterator"
          right: FunctionExpression[421,468]
            body: BlockStatement[433,468]
              body: ThrowStatement[437,465]
                argument: NewExpression[443,464]
                  callee: Identifier[447,452] name="Error"
                  arguments: Literal[453,463] value="replaced" raw="\"replaced\""
      body[1]: ExpressionStatement[471,486]
        expression: ArrayExpression[471,485]
          elements: SpreadElement[472,484]
            argument: Identifier[475,484] name="arguments"
      body[2]: ReturnStatement[488,506]
        argument: Literal[495,505] value="replaced" raw="\"replaced\""
  body[3]: FunctionDeclaration[509,627]
    id: Identifier[518,526] name="declared"
    body: BlockStatement[529,627]
      body[0]: VariableDeclaration[532,572] kind="var"
        declarations: VariableDeclarator[536,571]
          id: Identifier[536,545] name="arguments"
          init: ObjectExpression[548,571]
            properties[0]: Property[550,559] kind="init"
              key: Identifier[550,556] name="length"
              value: Literal[558,559] value=1 raw="1"
            properties[1]: Property[561,569] kind="init"
              key: Literal[561,562] value=0 raw="0"
              value: Literal[564,569] value="own" raw="\"own\""
      body[1]: ExpressionStatement[574,601]
        expression: ArrayExpression[574,600]
          elements: SpreadElement[575,599]
            argument: CallExpression[578,599]
              callee: MemberExpression[578,588]
                object: Identifier[578,583] name="Array"
                property: Identifier[584,588] name="from"
              arguments: Identifier[589,598] name="arguments"
      body[2]: ReturnStatement[603,625]
        argument: ArrayExpression[610,624]
          elements: SpreadElement[611,623]
            argument: Identifier[614,623] name="arguments"
  body[4]: FunctionDeclaration[628,687]
    id: Identifier[637,640] name="run"
    params: Identifier[641,646] name="label"
    body: BlockStatement[648,687]
      body[0]: ExpressionStatement[651,670]
        expression: CallExpression[651,669]
          callee: MemberExpression[651,662]
            object: Identifier[651,658] name="console"
            property: Identifier[659,662] name="log"
          arguments: Identifier[663,668] name="label"
      body[1]: ReturnStatement[672,685]
        argument: Identifier[679,684] name="label"
  body[5]: ExpressionStatement[688,724]
    expression: CallExpression[688,723]
      callee: MemberExpression[688,699]
        object: Identifier[688,695] name="console"
        property: Identifier[696,699] name="log"
      arguments[0]: CallExpression[700,712]
        callee: Identifier[700,706] name="spread"
        arguments[0]: Literal[707,708] value=1 raw="1"
        arguments[1]: Literal[710,711] value=2 raw="2"
      arguments[1]: CallExpression[714,722]
        callee: Identifier[714,719] name="after"
        arguments: Literal[720,721] value=3 raw="3"
  body[6]: ForOfStatement[725,864]
    left: VariableDeclaration[730,740] kind="const"
      declarations: VariableDeclarator[736,740]
        id: Identifier[736,740] name="test"
    right: ArrayExpression[744,764]
      elements[0]: Identifier[745,753] name="replaced"
      elements[1]: Identifier[755,763] name="declared"
    body: BlockStatement[766,864]
      body: TryStatement[769,862]
        block: BlockStatement[773,801]
          body: ExpressionStatement[777,798]
            expression: CallExpression[777,797]
              callee: MemberExpression[777,788]
                object: Identifier[777,784] name="console"
                property: Identifier[785,788] name="log"
              arguments: CallExpression[789,796]
                callee: Identifier[789,793] name="test"
                arguments: Literal[794,795] value=4 raw="4"
        handler: CatchClause[802,862]
          param: Identifier[809,814] name="error"
          body: BlockStatement[816,862]
            body: ExpressionStatement[820,859]
              expression: CallExpression[820,858]
                callee: MemberExpression[820,831]
                  object: Identifier[820,827] name="console"
                  property: Identifier[828,831] name="log"
                arguments[0]: MemberExpression[832,842]
                  object: Identifier[832,837] name="error"
                  property: Identifier[838,842] name="name"
                arguments[1]: MemberExpression[844,857]
                  object: Identifier[844,849] name="error"
                  property: Identifier[850,857] name="message"
```

## prints {"mode":"beautify"}: code

```
throws: Binding arguments in strict mode (21:5)
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function spread(){return"spread"}function after(){return run("after"),"after"}function replaced(){return arguments[Symbol.iterator]=function(){throw Error("replaced")},[...arguments],"replaced"}function declared(){var arguments={length:1,0:"own"};return[...Array.from(arguments)],[...arguments]}function run(label){return console.log(label),label}console.log(spread(1,2),after(3));for(let test of[replaced,declared])try{console.log(test(4))}catch(error){console.log(error.name,error.message)}
```

## prints {"mode":"minify","compress":{}}: code

```
function spread(){return"spread"}function after(){return run("after"),"after"}function replaced(){return arguments[Symbol.iterator]=function(){throw Error("replaced")},[...arguments],"replaced"}function declared(){var arguments={length:1,0:"own"};return[...Array.from(arguments)],[...arguments]}function run(r){return console.log(r),r}console.log(spread(1,2),after(3));for(let r of[replaced,declared])try{console.log(r(4))}catch(r){console.log(r.name,r.message)}
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
function spread(){return"spread"}function after(){return run("after"),"after"}function replaced(){return arguments[Symbol.iterator]=function(){throw Error("replaced")},[...arguments],"replaced"}function declared(){var arguments={length:1,0:"own"};return[...Array.from(arguments)],[...arguments]}function run(label){return console.log(label),label}console.log(spread(1,2),after(3));for(let test of[replaced,declared])try{console.log(test(4))}catch(error){console.log(error.name,error.message)}
```
