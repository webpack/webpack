## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,16] ,[16,17] name[18,24] )[24,25] {[26,27] name[29,36] .[36,37] name[37,40] ([40,41] [[41,42] name[42,51] [[51,52] +/-[52,53] num[53,54] ][54,55] ,[55,56] name[57,66] [[66,67] num[67,68] ][68,69] ,[69,70] name[71,80] [[80,81] string[81,85|82,84]="01" ][85,86] ,[86,87] name[88,97] [[97,98] +/-[98,99] num[99,100] ][100,101] ,[101,102] name[103,112] [[112,113] num[113,116] ][116,117] ][117,118] .[118,119] name[119,123] ([123,124] string[124,127|125,126]="," )[127,128] )[128,129] ;[129,130] }[131,132] )[132,133] ([133,134] string[134,137|135,136]="a" ,[137,138] string[139,142|140,141]="b" )[142,143] ;[143,144] ([145,146] function[146,154] ([155,156] name[156,161] ,[161,162] name[163,169] )[169,170] {[171,172] name[174,181] .[181,182] name[182,185] ([185,186] [[186,187] name[187,196] [[196,197] num[197,198] ][198,199] ,[199,200] name[201,210] [[210,211] num[211,212] ][212,213] ][213,214] .[214,215] name[215,219] ([219,220] string[220,223|221,222]="," )[223,224] )[224,225] ;[225,226] }[227,228] )[228,229] ([229,230] string[230,233|231,232]="a" )[233,234] ;[234,235] ([236,237] function[237,245] ([246,247] name[247,252] )[252,253] {[254,255] delete[257,263] name[264,273] [[273,274] num[274,275] ][275,276] ;[276,277] name[279,286] .[286,287] name[287,290] ([290,291] [[291,292] name[292,301] [[301,302] num[302,303] ][303,304] ][304,305] .[305,306] name[306,310] ([310,311] string[311,314|312,313]="," )[314,315] )[315,316] ;[316,317] }[318,319] )[319,320] ([320,321] string[321,324|322,323]="a" )[324,325] ;[325,326] ([327,328] function[328,336] ([337,338] name[338,343] )[343,344] {[345,346] {[348,349] name[352,355] name[356,361] =[362,363] string[364,371|365,370]="inner" ;[371,372] name[375,382] .[382,383] name[383,386] ([386,387] [[387,388] name[388,397] [[397,398] num[398,399] ][399,400] ][400,401] .[401,402] name[402,406] ([406,407] string[407,410|408,409]="," )[410,411] ,[411,412] name[413,418] )[418,419] ;[419,420] }[422,423] }[424,425] )[425,426] ([426,427] string[427,434|428,433]="outer" )[434,435] ;[435,436] ([437,438] function[438,446] ([447,448] name[448,453] ,[453,454] name[455,460] )[460,461] {[462,463] name[465,472] .[472,473] name[473,476] ([476,477] [[477,478] name[478,487] [[487,488] num[488,489] ][489,490] ,[490,491] name[492,501] [[501,502] num[502,503] ][503,504] ][504,505] .[505,506] name[506,510] ([510,511] string[511,514|512,513]="," )[514,515] )[515,516] ;[516,517] }[518,519] )[519,520] ([520,521] string[521,524|522,523]="a" ,[524,525] string[526,529|527,528]="b" )[529,530] ;[530,531] end=532
```

## parses: tree

```
Program[0,532] sourceType="script"
  body[0]: ExpressionStatement[0,144]
    expression: CallExpression[0,143]
      callee: FunctionExpression[1,132]
        params[0]: Identifier[11,16] name="first"
        params[1]: Identifier[18,24] name="second"
        body: BlockStatement[26,132]
          body: ExpressionStatement[29,130]
            expression: CallExpression[29,129]
              callee: MemberExpression[29,40]
                object: Identifier[29,36] name="console"
                property: Identifier[37,40] name="log"
              arguments: CallExpression[41,128]
                callee: MemberExpression[41,123]
                  object: ArrayExpression[41,118]
                    elements[0]: MemberExpression[42,55] computed
                      object: Identifier[42,51] name="arguments"
                      property: UnaryExpression[52,54] prefix operator="-"
                        argument: Literal[53,54] value=0 raw="0"
                    elements[1]: MemberExpression[57,69] computed
                      object: Identifier[57,66] name="arguments"
                      property: Literal[67,68] value=1 raw="1"
                    elements[2]: MemberExpression[71,86] computed
                      object: Identifier[71,80] name="arguments"
                      property: Literal[81,85] value="01" raw="\"01\""
                    elements[3]: MemberExpression[88,101] computed
                      object: Identifier[88,97] name="arguments"
                      property: UnaryExpression[98,100] prefix operator="-"
                        argument: Literal[99,100] value=1 raw="1"
                    elements[4]: MemberExpression[103,117] computed
                      object: Identifier[103,112] name="arguments"
                      property: Literal[113,116] value=1.5 raw="1.5"
                  property: Identifier[119,123] name="join"
                arguments: Literal[124,127] value="," raw="\",\""
      arguments[0]: Literal[134,137] value="a" raw="\"a\""
      arguments[1]: Literal[139,142] value="b" raw="\"b\""
  body[1]: ExpressionStatement[145,235]
    expression: CallExpression[145,234]
      callee: FunctionExpression[146,228]
        params[0]: Identifier[156,161] name="first"
        params[1]: Identifier[163,169] name="second"
        body: BlockStatement[171,228]
          body: ExpressionStatement[174,226]
            expression: CallExpression[174,225]
              callee: MemberExpression[174,185]
                object: Identifier[174,181] name="console"
                property: Identifier[182,185] name="log"
              arguments: CallExpression[186,224]
                callee: MemberExpression[186,219]
                  object: ArrayExpression[186,214]
                    elements[0]: MemberExpression[187,199] computed
                      object: Identifier[187,196] name="arguments"
                      property: Literal[197,198] value=0 raw="0"
                    elements[1]: MemberExpression[201,213] computed
                      object: Identifier[201,210] name="arguments"
                      property: Literal[211,212] value=1 raw="1"
                  property: Identifier[215,219] name="join"
                arguments: Literal[220,223] value="," raw="\",\""
      arguments: Literal[230,233] value="a" raw="\"a\""
  body[2]: ExpressionStatement[236,326]
    expression: CallExpression[236,325]
      callee: FunctionExpression[237,319]
        params: Identifier[247,252] name="first"
        body: BlockStatement[254,319]
          body[0]: ExpressionStatement[257,277]
            expression: UnaryExpression[257,276] prefix operator="delete"
              argument: MemberExpression[264,276] computed
                object: Identifier[264,273] name="arguments"
                property: Literal[274,275] value=0 raw="0"
          body[1]: ExpressionStatement[279,317]
            expression: CallExpression[279,316]
              callee: MemberExpression[279,290]
                object: Identifier[279,286] name="console"
                property: Identifier[287,290] name="log"
              arguments: CallExpression[291,315]
                callee: MemberExpression[291,310]
                  object: ArrayExpression[291,305]
                    elements: MemberExpression[292,304] computed
                      object: Identifier[292,301] name="arguments"
                      property: Literal[302,303] value=0 raw="0"
                  property: Identifier[306,310] name="join"
                arguments: Literal[311,314] value="," raw="\",\""
      arguments: Literal[321,324] value="a" raw="\"a\""
  body[3]: ExpressionStatement[327,436]
    expression: CallExpression[327,435]
      callee: FunctionExpression[328,425]
        params: Identifier[338,343] name="first"
        body: BlockStatement[345,425]
          body: BlockStatement[348,423]
            body[0]: VariableDeclaration[352,372] kind="let"
              declarations: VariableDeclarator[356,371]
                id: Identifier[356,361] name="first"
                init: Literal[364,371] value="inner" raw="\"inner\""
            body[1]: ExpressionStatement[375,420]
              expression: CallExpression[375,419]
                callee: MemberExpression[375,386]
                  object: Identifier[375,382] name="console"
                  property: Identifier[383,386] name="log"
                arguments[0]: CallExpression[387,411]
                  callee: MemberExpression[387,406]
                    object: ArrayExpression[387,401]
                      elements: MemberExpression[388,400] computed
                        object: Identifier[388,397] name="arguments"
                        property: Literal[398,399] value=0 raw="0"
                    property: Identifier[402,406] name="join"
                  arguments: Literal[407,410] value="," raw="\",\""
                arguments[1]: Identifier[413,418] name="first"
      arguments: Literal[427,434] value="outer" raw="\"outer\""
  body[4]: ExpressionStatement[437,531]
    expression: CallExpression[437,530]
      callee: FunctionExpression[438,519]
        params[0]: Identifier[448,453] name="first"
        params[1]: Identifier[455,460] name="first"
        body: BlockStatement[462,519]
          body: ExpressionStatement[465,517]
            expression: CallExpression[465,516]
              callee: MemberExpression[465,476]
                object: Identifier[465,472] name="console"
                property: Identifier[473,476] name="log"
              arguments: CallExpression[477,515]
                callee: MemberExpression[477,510]
                  object: ArrayExpression[477,505]
                    elements[0]: MemberExpression[478,490] computed
                      object: Identifier[478,487] name="arguments"
                      property: Literal[488,489] value=0 raw="0"
                    elements[1]: MemberExpression[492,504] computed
                      object: Identifier[492,501] name="arguments"
                      property: Literal[502,503] value=1 raw="1"
                  property: Identifier[506,510] name="join"
                arguments: Literal[511,514] value="," raw="\",\""
      arguments[0]: Literal[521,524] value="a" raw="\"a\""
      arguments[1]: Literal[526,529] value="b" raw="\"b\""
```

## prints {"mode":"beautify"}: code

```
throws: Argument name clash (17:18)
```

## prints {"mode":"minify","compress":{"arguments":true},"mangle":false}: code

```
!function(first,second){console.log([first,second,arguments["01"],arguments[-1],arguments[1.5]].join(","))}("a","b"),function(first,second){console.log([arguments[0],arguments[1]].join(","))}("a"),function(first){delete arguments[0],console.log([arguments[0]].join(","))}("a"),function(first){console.log([arguments[0]].join(","),"inner")}("outer"),function(first,first){console.log([arguments[0],arguments[1]].join(","))}("a","b");
```
