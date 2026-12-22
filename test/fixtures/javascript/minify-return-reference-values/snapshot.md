## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,22] ,[22,23] name[24,30] )[30,31] {[32,33] function[35,43] name[44,48] ([48,49] name[49,53] ,[53,54] name[55,60] )[60,61] {[62,63] if[66,68] ([69,70] name[70,74] )[74,75] return[76,82] ([83,84] num[84,85] ,[85,86] name[87,92] .[92,93] name[93,99] )[99,100] ;[100,101] return[104,110] ([111,112] num[112,113] ,[113,114] name[115,120] .[120,121] name[121,127] )[127,128] ;[128,129] }[131,132] return[134,140] name[141,145] ([145,146] name[146,150] ,[150,151] name[152,158] )[158,159] ([159,160] )[160,161] ;[161,162] }[163,164] function[165,173] name[174,184] ([184,185] name[185,189] ,[189,190] name[191,197] )[197,198] {[199,200] function[202,210] name[211,215] ([215,216] name[216,220] ,[220,221] name[222,227] )[227,228] {[229,230] var[233,236] name[237,242] ;[242,243] if[246,248] ([249,250] name[250,254] )[254,255] return[256,262] name[263,268] =[269,270] name[271,276] .[276,277] name[277,283] ;[283,284] return[287,293] name[294,299] =[300,301] name[302,307] .[307,308] name[308,314] ;[314,315] }[317,318] return[320,326] name[327,331] ([331,332] name[332,336] ,[336,337] name[338,344] )[344,345] ([345,346] )[346,347] ;[347,348] }[349,350] function[351,359] name[360,368] ([368,369] name[369,374] ,[374,375] name[376,380] ,[380,381] name[382,386] )[386,387] {[388,389] function[391,399] name[400,404] ([404,405] name[405,409] ,[409,410] name[411,419] )[419,420] {[421,422] if[425,427] ([428,429] name[429,433] )[433,434] return[435,441] name[442,450] ;[450,451] return[454,460] name[461,469] ;[469,470] }[472,473] return[475,481] name[482,486] ([486,487] name[487,491] ,[491,492] name[493,497] )[497,498] ([498,499] string[499,513|500,512]="typeof local" )[513,514] ;[514,515] }[516,517] var[518,521] name[522,528] =[529,530] {[531,532] name[534,540] :[540,541] function[542,550] ([551,552] )[552,553] {[554,555] string[558,570|559,569]="use strict" ;[570,571] return[574,580] this[581,585] ==/!=/===/!==[586,589] void[590,594] num[595,596] ;[596,597] }[599,600] }[601,602] ;[602,603] name[604,611] .[611,612] name[612,615] ([615,616] name[616,624] ([624,625] true[625,629] ,[629,630] name[631,637] )[637,638] ,[638,639] name[640,648] ([648,649] false[649,654] ,[654,655] name[656,662] )[662,663] )[663,664] ;[664,665] name[666,673] .[673,674] name[674,677] ([677,678] name[678,688] ([688,689] true[689,693] ,[693,694] name[695,701] )[701,702] ,[702,703] name[704,714] ([714,715] false[715,720] ,[720,721] name[722,728] )[728,729] )[729,730] ;[730,731] name[732,739] .[739,740] name[740,743] ([743,744] name[744,752] ([752,753] num[753,754] ,[754,755] name[756,760] ,[760,761] true[762,766] )[766,767] ,[767,768] name[769,777] ([777,778] num[778,779] ,[779,780] name[781,785] ,[785,786] false[787,792] )[792,793] )[793,794] ;[794,795] end=796
```

## parses: tree

```
Program[0,796] sourceType="script"
  body[0]: FunctionDeclaration[0,164]
    id: Identifier[9,17] name="sequence"
    params[0]: Identifier[18,22] name="flag"
    params[1]: Identifier[24,30] name="object"
    body: BlockStatement[32,164]
      body[0]: FunctionDeclaration[35,132]
        id: Identifier[44,48] name="pick"
        params[0]: Identifier[49,53] name="test"
        params[1]: Identifier[55,60] name="value"
        body: BlockStatement[62,132]
          body[0]: IfStatement[66,101]
            test: Identifier[70,74] name="test"
            consequent: ReturnStatement[76,101]
              argument: SequenceExpression[84,99]
                expressions[0]: Literal[84,85] value=0 raw="0"
                expressions[1]: MemberExpression[87,99]
                  object: Identifier[87,92] name="value"
                  property: Identifier[93,99] name="method"
          body[1]: ReturnStatement[104,129]
            argument: SequenceExpression[112,127]
              expressions[0]: Literal[112,113] value=0 raw="0"
              expressions[1]: MemberExpression[115,127]
                object: Identifier[115,120] name="value"
                property: Identifier[121,127] name="method"
      body[1]: ReturnStatement[134,162]
        argument: CallExpression[141,161]
          callee: CallExpression[141,159]
            callee: Identifier[141,145] name="pick"
            arguments[0]: Identifier[146,150] name="flag"
            arguments[1]: Identifier[152,158] name="object"
  body[1]: FunctionDeclaration[165,350]
    id: Identifier[174,184] name="assignment"
    params[0]: Identifier[185,189] name="flag"
    params[1]: Identifier[191,197] name="object"
    body: BlockStatement[199,350]
      body[0]: FunctionDeclaration[202,318]
        id: Identifier[211,215] name="pick"
        params[0]: Identifier[216,220] name="test"
        params[1]: Identifier[222,227] name="value"
        body: BlockStatement[229,318]
          body[0]: VariableDeclaration[233,243] kind="var"
            declarations: VariableDeclarator[237,242]
              id: Identifier[237,242] name="local"
          body[1]: IfStatement[246,284]
            test: Identifier[250,254] name="test"
            consequent: ReturnStatement[256,284]
              argument: AssignmentExpression[263,283] operator="="
                left: Identifier[263,268] name="local"
                right: MemberExpression[271,283]
                  object: Identifier[271,276] name="value"
                  property: Identifier[277,283] name="method"
          body[2]: ReturnStatement[287,315]
            argument: AssignmentExpression[294,314] operator="="
              left: Identifier[294,299] name="local"
              right: MemberExpression[302,314]
                object: Identifier[302,307] name="value"
                property: Identifier[308,314] name="method"
      body[1]: ReturnStatement[320,348]
        argument: CallExpression[327,347]
          callee: CallExpression[327,345]
            callee: Identifier[327,331] name="pick"
            arguments[0]: Identifier[332,336] name="flag"
            arguments[1]: Identifier[338,344] name="object"
  body[2]: FunctionDeclaration[351,517]
    id: Identifier[360,368] name="indirect"
    params[0]: Identifier[369,374] name="local"
    params[1]: Identifier[376,380] name="eval"
    params[2]: Identifier[382,386] name="flag"
    body: BlockStatement[388,517]
      body[0]: FunctionDeclaration[391,473]
        id: Identifier[400,404] name="pick"
        params[0]: Identifier[405,409] name="test"
        params[1]: Identifier[411,419] name="callback"
        body: BlockStatement[421,473]
          body[0]: IfStatement[425,451]
            test: Identifier[429,433] name="test"
            consequent: ReturnStatement[435,451]
              argument: Identifier[442,450] name="callback"
          body[1]: ReturnStatement[454,470]
            argument: Identifier[461,469] name="callback"
      body[1]: ReturnStatement[475,515]
        argument: CallExpression[482,514]
          callee: CallExpression[482,498]
            callee: Identifier[482,486] name="pick"
            arguments[0]: Identifier[487,491] name="flag"
            arguments[1]: Identifier[493,497] name="eval"
          arguments: Literal[499,513] value="typeof local" raw="\"typeof local\""
  body[3]: VariableDeclaration[518,603] kind="var"
    declarations: VariableDeclarator[522,602]
      id: Identifier[522,528] name="object"
      init: ObjectExpression[531,602]
        properties: Property[534,600] kind="init"
          key: Identifier[534,540] name="method"
          value: FunctionExpression[542,600]
            body: BlockStatement[554,600]
              body[0]: ExpressionStatement[558,571] directive="use strict"
                expression: Literal[558,570] value="use strict" raw="\"use strict\""
              body[1]: ReturnStatement[574,597]
                argument: BinaryExpression[581,596] operator="==="
                  left: ThisExpression[581,585]
                  right: UnaryExpression[590,596] prefix operator="void"
                    argument: Literal[595,596] value=0 raw="0"
  body[4]: ExpressionStatement[604,665]
    expression: CallExpression[604,664]
      callee: MemberExpression[604,615]
        object: Identifier[604,611] name="console"
        property: Identifier[612,615] name="log"
      arguments[0]: CallExpression[616,638]
        callee: Identifier[616,624] name="sequence"
        arguments[0]: Literal[625,629] value=true raw="true"
        arguments[1]: Identifier[631,637] name="object"
      arguments[1]: CallExpression[640,663]
        callee: Identifier[640,648] name="sequence"
        arguments[0]: Literal[649,654] value=false raw="false"
        arguments[1]: Identifier[656,662] name="object"
  body[5]: ExpressionStatement[666,731]
    expression: CallExpression[666,730]
      callee: MemberExpression[666,677]
        object: Identifier[666,673] name="console"
        property: Identifier[674,677] name="log"
      arguments[0]: CallExpression[678,702]
        callee: Identifier[678,688] name="assignment"
        arguments[0]: Literal[689,693] value=true raw="true"
        arguments[1]: Identifier[695,701] name="object"
      arguments[1]: CallExpression[704,729]
        callee: Identifier[704,714] name="assignment"
        arguments[0]: Literal[715,720] value=false raw="false"
        arguments[1]: Identifier[722,728] name="object"
  body[6]: ExpressionStatement[732,795]
    expression: CallExpression[732,794]
      callee: MemberExpression[732,743]
        object: Identifier[732,739] name="console"
        property: Identifier[740,743] name="log"
      arguments[0]: CallExpression[744,767]
        callee: Identifier[744,752] name="indirect"
        arguments[0]: Literal[753,754] value=1 raw="1"
        arguments[1]: Identifier[756,760] name="eval"
        arguments[2]: Literal[762,766] value=true raw="true"
      arguments[1]: CallExpression[769,793]
        callee: Identifier[769,777] name="indirect"
        arguments[0]: Literal[778,779] value=2 raw="2"
        arguments[1]: Identifier[781,785] name="eval"
        arguments[2]: Literal[787,792] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
throws: Binding eval in strict mode (16:25)
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function sequence(flag,object){return(flag?object.method:object.method)()}function assignment(flag,object){return(flag?object.method:object.method)()}function indirect(local,eval,flag){function pick(test,callback){return callback}return pick(flag,eval)("typeof local")}var object={method:function(){"use strict";return this===void 0}};console.log(sequence(!0,object),sequence(!1,object)),console.log(assignment(!0,object),assignment(!1,object)),console.log(indirect(1,eval,!0),indirect(2,eval,!1));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function sequence(e,t){return(e?t.method:t.method)()}function assignment(e,t){return(e?t.method:t.method)()}function indirect(local,eval,flag){function pick(e,t){return t}return pick(flag,eval)("typeof local")}var object={method:function(){"use strict";return this===void 0}};console.log(sequence(!0,object),sequence(!1,object)),console.log(assignment(!0,object),assignment(!1,object)),console.log(indirect(1,eval,!0),indirect(2,eval,!1));
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{},"mangle":false}: code

```
function sequence(flag,object){return(flag?object.method:object.method)()}function assignment(flag,object){return(flag?object.method:object.method)()}function indirect(local,eval,flag){function pick(test,callback){return callback}return pick(flag,eval)("typeof local")}var object={method:function(){"use strict";return this===void 0}};console.log(sequence(!0,object),sequence(!1,object)),console.log(assignment(!0,object),assignment(!1,object)),console.log(indirect(1,eval,!0),indirect(2,eval,!1));
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{},"mangle":true}: code

```
function sequence(e,t){return(e?t.method:t.method)()}function assignment(e,t){return(e?t.method:t.method)()}function indirect(local,eval,flag){function pick(e,t){return t}return pick(flag,eval)("typeof local")}var object={method:function(){"use strict";return this===void 0}};console.log(sequence(!0,object),sequence(!1,object)),console.log(assignment(!0,object),assignment(!1,object)),console.log(indirect(1,eval,!0),indirect(2,eval,!1));
```

## prints {"mode":"minify","sourceType":"script","module":true,"compress":{},"mangle":false}: code

```
function sequence(flag,object){return(flag?object.method:object.method)()}function assignment(flag,object){return(flag?object.method:object.method)()}function indirect(local,eval,flag){function pick(test,callback){return callback}return pick(flag,eval)("typeof local")}var object={method:function(){"use strict";return this===void 0}};console.log(sequence(!0,object),sequence(!1,object)),console.log(assignment(!0,object),assignment(!1,object)),console.log(indirect(1,eval,!0),indirect(2,eval,!1));
```

## prints {"mode":"minify","sourceType":"script","module":true,"compress":{},"mangle":true}: code

```
function sequence(e,t){return(e?t.method:t.method)()}function assignment(e,t){return(e?t.method:t.method)()}function indirect(local,eval,flag){function pick(e,t){return t}return pick(flag,eval)("typeof local")}var object={method:function(){"use strict";return this===void 0}};console.log(sequence(!0,object),sequence(!1,object)),console.log(assignment(!0,object),assignment(!1,object)),console.log(indirect(1,eval,!0),indirect(2,eval,!1));
```
