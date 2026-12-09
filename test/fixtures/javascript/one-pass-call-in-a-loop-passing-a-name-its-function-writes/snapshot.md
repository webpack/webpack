## tokenizes: tokens

```
!/~[0,1] ([1,2] function[2,10] ([11,12] )[12,13] {[14,15] var[17,20] name[21,22] ;[22,23] function[25,33] name[34,36] ([36,37] name[37,38] )[38,39] {[40,41] name[44,51] .[51,52] name[52,55] ([55,56] name[56,57] )[57,58] ;[58,59] }[61,62] for[64,67] ([68,69] name[69,70] in[71,73] {[74,75] name[76,77] :[77,78] num[79,80] ,[80,81] name[82,83] :[83,84] num[85,86] }[87,88] )[88,89] name[90,92] ([92,93] name[93,94] )[94,95] ;[95,96] }[97,98] )[98,99] ([99,100] )[100,101] ;[101,102] !/~[103,104] ([104,105] function[105,113] ([114,115] )[115,116] {[117,118] var[120,123] name[124,125] ;[125,126] var[128,131] name[132,135] =[136,137] [[138,139] ][139,140] ;[140,141] function[143,151] name[152,154] ([154,155] name[155,156] )[156,157] {[158,159] name[162,163] =[164,165] string[166,175|167,174]="written" ;[175,176] name[179,182] .[182,183] name[183,187] ([187,188] name[188,189] )[189,190] ;[190,191] }[193,194] for[196,199] ([200,201] name[201,202] in[203,205] {[206,207] name[208,209] :[209,210] num[211,212] ,[212,213] name[214,215] :[215,216] num[217,218] }[219,220] )[220,221] name[222,224] ([224,225] name[225,226] )[226,227] ;[227,228] name[230,237] .[237,238] name[238,241] ([241,242] name[242,245] .[245,246] name[246,250] ([250,251] )[251,252] )[252,253] ;[253,254] }[255,256] )[256,257] ([257,258] )[258,259] ;[259,260] !/~[261,262] ([262,263] function[263,271] ([272,273] )[273,274] {[275,276] var[278,281] name[282,283] ;[283,284] var[286,289] name[290,293] =[294,295] [[296,297] ][297,298] ;[298,299] function[301,309] name[310,312] ([312,313] name[313,314] )[314,315] {[316,317] [[320,321] num[321,322] ][322,323] .[323,324] name[324,331] ([331,332] function[332,340] ([341,342] name[342,343] )[343,344] {[345,346] name[350,353] .[353,354] name[354,358] ([358,359] name[359,360] ,[360,361] name[362,363] )[363,364] ;[364,365] }[368,369] )[369,370] ;[370,371] }[373,374] for[376,379] ([380,381] name[381,382] in[383,385] {[386,387] name[388,389] :[389,390] num[391,392] ,[392,393] name[394,395] :[395,396] num[397,398] }[399,400] )[400,401] name[402,404] ([404,405] name[405,406] )[406,407] ;[407,408] name[410,417] .[417,418] name[418,421] ([421,422] name[422,425] .[425,426] name[426,430] ([430,431] )[431,432] )[432,433] ;[433,434] }[435,436] )[436,437] ([437,438] )[438,439] ;[439,440] function[441,449] name[450,457] ([457,458] name[458,463] )[463,464] {[465,466] var[468,471] name[472,476] =[477,478] name[479,488] ;[488,489] function[491,499] name[500,506] ([506,507] )[507,508] {[509,510] name[513,517] [[517,518] num[518,519] ][519,520] =[521,522] num[523,524] ;[524,525] }[527,528] var[530,533] name[534,540] =[541,542] ([543,544] function[544,552] ([553,554] name[554,559] )[559,560] {[561,562] name[565,571] ([571,572] )[572,573] ;[573,574] return[577,583] name[584,589] ;[589,590] }[592,593] )[593,594] ([594,595] name[595,600] )[600,601] ;[601,602] name[604,609] =[610,611] num[612,613] ;[613,614] return[616,622] name[623,629] ;[629,630] }[631,632] name[633,640] .[640,641] name[641,644] ([644,645] name[645,652] ([652,653] num[653,654] )[654,655] )[655,656] ;[656,657] end=658
```

## parses: tree

```
Program[0,658] sourceType="module"
  body[0]: ExpressionStatement[0,102]
    expression: UnaryExpression[0,101] prefix operator="!"
      argument: CallExpression[1,101]
        callee: FunctionExpression[2,98]
          body: BlockStatement[14,98]
            body[0]: VariableDeclaration[17,23] kind="var"
              declarations: VariableDeclarator[21,22]
                id: Identifier[21,22] name="i"
            body[1]: FunctionDeclaration[25,62]
              id: Identifier[34,36] name="fn"
              params: Identifier[37,38] name="j"
              body: BlockStatement[40,62]
                body: ExpressionStatement[44,59]
                  expression: CallExpression[44,58]
                    callee: MemberExpression[44,55]
                      object: Identifier[44,51] name="console"
                      property: Identifier[52,55] name="log"
                    arguments: Identifier[56,57] name="j"
            body[2]: ForInStatement[64,96]
              left: Identifier[69,70] name="i"
              right: ObjectExpression[74,88]
                properties[0]: Property[76,80] kind="init"
                  key: Identifier[76,77] name="a"
                  value: Literal[79,80] value=1 raw="1"
                properties[1]: Property[82,86] kind="init"
                  key: Identifier[82,83] name="b"
                  value: Literal[85,86] value=2 raw="2"
              body: ExpressionStatement[90,96]
                expression: CallExpression[90,95]
                  callee: Identifier[90,92] name="fn"
                  arguments: Identifier[93,94] name="i"
  body[1]: ExpressionStatement[103,260]
    expression: UnaryExpression[103,259] prefix operator="!"
      argument: CallExpression[104,259]
        callee: FunctionExpression[105,256]
          body: BlockStatement[117,256]
            body[0]: VariableDeclaration[120,126] kind="var"
              declarations: VariableDeclarator[124,125]
                id: Identifier[124,125] name="i"
            body[1]: VariableDeclaration[128,141] kind="var"
              declarations: VariableDeclarator[132,140]
                id: Identifier[132,135] name="log"
                init: ArrayExpression[138,140]
            body[2]: FunctionDeclaration[143,194]
              id: Identifier[152,154] name="fn"
              params: Identifier[155,156] name="j"
              body: BlockStatement[158,194]
                body[0]: ExpressionStatement[162,176]
                  expression: AssignmentExpression[162,175] operator="="
                    left: Identifier[162,163] name="i"
                    right: Literal[166,175] value="written" raw="\"written\""
                body[1]: ExpressionStatement[179,191]
                  expression: CallExpression[179,190]
                    callee: MemberExpression[179,187]
                      object: Identifier[179,182] name="log"
                      property: Identifier[183,187] name="push"
                    arguments: Identifier[188,189] name="j"
            body[3]: ForInStatement[196,228]
              left: Identifier[201,202] name="i"
              right: ObjectExpression[206,220]
                properties[0]: Property[208,212] kind="init"
                  key: Identifier[208,209] name="a"
                  value: Literal[211,212] value=1 raw="1"
                properties[1]: Property[214,218] kind="init"
                  key: Identifier[214,215] name="b"
                  value: Literal[217,218] value=2 raw="2"
              body: ExpressionStatement[222,228]
                expression: CallExpression[222,227]
                  callee: Identifier[222,224] name="fn"
                  arguments: Identifier[225,226] name="i"
            body[4]: ExpressionStatement[230,254]
              expression: CallExpression[230,253]
                callee: MemberExpression[230,241]
                  object: Identifier[230,237] name="console"
                  property: Identifier[238,241] name="log"
                arguments: CallExpression[242,252]
                  callee: MemberExpression[242,250]
                    object: Identifier[242,245] name="log"
                    property: Identifier[246,250] name="join"
  body[2]: ExpressionStatement[261,440]
    expression: UnaryExpression[261,439] prefix operator="!"
      argument: CallExpression[262,439]
        callee: FunctionExpression[263,436]
          body: BlockStatement[275,436]
            body[0]: VariableDeclaration[278,284] kind="var"
              declarations: VariableDeclarator[282,283]
                id: Identifier[282,283] name="i"
            body[1]: VariableDeclaration[286,299] kind="var"
              declarations: VariableDeclarator[290,298]
                id: Identifier[290,293] name="log"
                init: ArrayExpression[296,298]
            body[2]: FunctionDeclaration[301,374]
              id: Identifier[310,312] name="fn"
              params: Identifier[313,314] name="j"
              body: BlockStatement[316,374]
                body: ExpressionStatement[320,371]
                  expression: CallExpression[320,370]
                    callee: MemberExpression[320,331]
                      object: ArrayExpression[320,323]
                        elements: Literal[321,322] value=1 raw="1"
                      property: Identifier[324,331] name="forEach"
                    arguments: FunctionExpression[332,369]
                      params: Identifier[342,343] name="i"
                      body: BlockStatement[345,369]
                        body: ExpressionStatement[350,365]
                          expression: CallExpression[350,364]
                            callee: MemberExpression[350,358]
                              object: Identifier[350,353] name="log"
                              property: Identifier[354,358] name="push"
                            arguments[0]: Identifier[359,360] name="j"
                            arguments[1]: Identifier[362,363] name="i"
            body[3]: ForInStatement[376,408]
              left: Identifier[381,382] name="i"
              right: ObjectExpression[386,400]
                properties[0]: Property[388,392] kind="init"
                  key: Identifier[388,389] name="a"
                  value: Literal[391,392] value=1 raw="1"
                properties[1]: Property[394,398] kind="init"
                  key: Identifier[394,395] name="b"
                  value: Literal[397,398] value=2 raw="2"
              body: ExpressionStatement[402,408]
                expression: CallExpression[402,407]
                  callee: Identifier[402,404] name="fn"
                  arguments: Identifier[405,406] name="i"
            body[4]: ExpressionStatement[410,434]
              expression: CallExpression[410,433]
                callee: MemberExpression[410,421]
                  object: Identifier[410,417] name="console"
                  property: Identifier[418,421] name="log"
                arguments: CallExpression[422,432]
                  callee: MemberExpression[422,430]
                    object: Identifier[422,425] name="log"
                    property: Identifier[426,430] name="join"
  body[3]: FunctionDeclaration[441,632]
    id: Identifier[450,457] name="aliased"
    params: Identifier[458,463] name="bytes"
    body: BlockStatement[465,632]
      body[0]: VariableDeclaration[468,489] kind="var"
        declarations: VariableDeclarator[472,488]
          id: Identifier[472,476] name="args"
          init: Identifier[479,488] name="arguments"
      body[1]: FunctionDeclaration[491,528]
        id: Identifier[500,506] name="change"
        body: BlockStatement[509,528]
          body: ExpressionStatement[513,525]
            expression: AssignmentExpression[513,524] operator="="
              left: MemberExpression[513,520] computed
                object: Identifier[513,517] name="args"
                property: Literal[518,519] value=0 raw="0"
              right: Literal[523,524] value=2 raw="2"
      body[2]: VariableDeclaration[530,602] kind="var"
        declarations: VariableDeclarator[534,601]
          id: Identifier[534,540] name="result"
          init: CallExpression[543,601]
            callee: FunctionExpression[544,593]
              params: Identifier[554,559] name="value"
              body: BlockStatement[561,593]
                body[0]: ExpressionStatement[565,574]
                  expression: CallExpression[565,573]
                    callee: Identifier[565,571] name="change"
                body[1]: ReturnStatement[577,590]
                  argument: Identifier[584,589] name="value"
            arguments: Identifier[595,600] name="bytes"
      body[3]: ExpressionStatement[604,614]
        expression: AssignmentExpression[604,613] operator="="
          left: Identifier[604,609] name="bytes"
          right: Literal[612,613] value=3 raw="3"
      body[4]: ReturnStatement[616,630]
        argument: Identifier[623,629] name="result"
  body[4]: ExpressionStatement[633,657]
    expression: CallExpression[633,656]
      callee: MemberExpression[633,644]
        object: Identifier[633,640] name="console"
        property: Identifier[641,644] name="log"
      arguments: CallExpression[645,655]
        callee: Identifier[645,652] name="aliased"
        arguments: Literal[653,654] value=1 raw="1"
```

## prints {"mode":"minify"}: code

```
!function(){var i;function fn(j){console.log(j)}for(i in{a:1,b:2})fn(i)}();!function(){var i;var log=[];function fn(j){i="written";log.push(j)}for(i in{a:1,b:2})fn(i);console.log(log.join())}();!function(){var i;var log=[];function fn(j){[1].forEach(function(i){log.push(j,i)})}for(i in{a:1,b:2})fn(i);console.log(log.join())}();function aliased(bytes){var args=arguments;function change(){args[0]=2}var result=function(value){change();return value}(bytes);bytes=3;return result}console.log(aliased(1));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(){var i;for(i in{a:1,b:2})console.log(i)}(),!function(){var i,log=[];function fn(j){i="written",log.push(j)}for(i in{a:1,b:2})fn(i);console.log(log.join())}(),!function(){var i,log=[];function fn(j){[1].forEach(function(i){log.push(j,i)})}for(i in{a:1,b:2})fn(i);console.log(log.join())}();function aliased(bytes){var args=arguments,result=function(value){return args[0]=2,value}(bytes);return bytes=3,result}console.log(aliased(1));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
!function(){var n;for(n in{a:1,b:2})console.log(n)}(),!function(){var n,o=[];function i(i){n="written",o.push(i)}for(n in{a:1,b:2})i(n);console.log(o.join())}(),!function(){var n,o=[];function i(n){[1].forEach(function(i){o.push(n,i)})}for(n in{a:1,b:2})i(n);console.log(o.join())}();function aliased(n){var o=arguments,i=function(n){return o[0]=2,n}(n);return n=3,i}console.log(aliased(1));
```
