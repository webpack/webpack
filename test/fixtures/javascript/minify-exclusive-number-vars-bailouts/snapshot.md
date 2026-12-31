## tokenizes: tokens

```
function[0,8] name[9,22] ([22,23] )[23,24] {[25,26] if[28,30] ([31,32] name[32,33] )[33,34] if[35,37] ([38,39] name[39,40] )[40,41] var[42,45] name[46,55] =[56,57] num[58,59] ;[59,60] else[61,65] var[66,69] name[70,75] =[76,77] num[78,79] ;[79,80] return[82,88] name[89,98] +/-[99,100] name[101,106] ;[106,107] }[108,109] function[110,118] name[119,132] ([132,133] )[133,134] {[135,136] if[138,140] ([141,142] name[142,143] )[143,144] if[145,147] ([148,149] name[149,150] )[150,151] var[152,155] name[156,160] =[161,162] num[163,164] ;[164,165] else[166,170] if[171,173] ([174,175] name[175,176] )[176,177] var[178,181] name[182,187] =[188,189] num[190,191] ;[191,192] else[193,197] var[198,201] name[202,207] =[208,209] num[210,211] ;[211,212] return[214,220] name[221,225] +/-[226,227] name[228,233] ;[233,234] }[235,236] function[237,245] name[246,261] ([261,262] )[262,263] {[264,265] if[267,269] ([270,271] name[271,272] )[272,273] if[274,276] ([277,278] name[278,279] )[279,280] var[281,284] name[285,289] =[290,291] num[292,293] ;[293,294] else[295,299] if[300,302] ([303,304] name[304,305] )[305,306] var[307,310] name[311,316] =[317,318] num[319,320] ;[320,321] else[322,326] name[327,331] =[332,333] num[334,335] ,[335,336] name[337,342] =[343,344] num[345,346] ;[346,347] return[349,355] name[356,360] +/-[361,362] name[363,368] ;[368,369] }[370,371] function[372,380] name[381,393] ([393,394] )[394,395] {[396,397] if[399,401] ([402,403] class[403,408] {[409,410] name[413,419] [[420,421] {[421,422] name[423,431] ([431,432] )[432,433] {[434,435] name[436,440] =[441,442] num[443,444] ;[444,445] name[446,451] =[452,453] num[454,455] ;[455,456] return[457,463] string[464,469|465,468]="key" ;[469,470] }[471,472] }[473,474] ][474,475] ([475,476] )[476,477] {[478,479] }[479,480] }[482,483] )[483,484] if[485,487] ([488,489] name[489,490] )[490,491] var[492,495] name[496,500] =[501,502] num[503,504] ;[504,505] else[506,510] var[511,514] name[515,520] =[521,522] num[523,524] ;[524,525] return[527,533] name[534,538] +/-[539,540] name[541,546] ;[546,547] }[548,549] var[551,554] name[555,556] =[557,558] true[559,563] ,[563,564] name[565,566] ,[566,567] name[568,569] ;[569,570] for[571,574] ([575,576] name[576,577] name[578,580] [[581,582] false[582,587] ,[587,588] true[589,593] ][593,594] )[594,595] for[596,599] ([600,601] name[601,602] name[603,605] [[606,607] false[607,612] ,[612,613] true[614,618] ][618,619] )[619,620] {[621,622] name[624,631] .[631,632] name[632,635] ([635,636] name[636,649] ([649,650] )[650,651] ,[651,652] name[653,666] ([666,667] )[667,668] ,[668,669] name[670,685] ([685,686] )[686,687] ,[687,688] name[689,701] ([701,702] )[702,703] )[703,704] ;[704,705] }[706,707] end=708
```

## parses: tree

```
Program[0,708] sourceType="script"
  body[0]: FunctionDeclaration[0,109]
    id: Identifier[9,22] name="keepArguments"
    body: BlockStatement[25,109]
      body[0]: IfStatement[28,80]
        test: Identifier[32,33] name="a"
        consequent: IfStatement[35,80]
          test: Identifier[39,40] name="b"
          consequent: VariableDeclaration[42,60] kind="var"
            declarations: VariableDeclarator[46,59]
              id: Identifier[46,55] name="arguments"
              init: Literal[58,59] value=1 raw="1"
          alternate: VariableDeclaration[66,80] kind="var"
            declarations: VariableDeclarator[70,79]
              id: Identifier[70,75] name="right"
              init: Literal[78,79] value=2 raw="2"
      body[1]: ReturnStatement[82,107]
        argument: BinaryExpression[89,106] operator="+"
          left: Identifier[89,98] name="arguments"
          right: Identifier[101,106] name="right"
  body[1]: FunctionDeclaration[110,236]
    id: Identifier[119,132] name="keepOtherLeaf"
    body: BlockStatement[135,236]
      body[0]: IfStatement[138,212]
        test: Identifier[142,143] name="a"
        consequent: IfStatement[145,212]
          test: Identifier[149,150] name="b"
          consequent: VariableDeclaration[152,165] kind="var"
            declarations: VariableDeclarator[156,164]
              id: Identifier[156,160] name="left"
              init: Literal[163,164] value=1 raw="1"
          alternate: IfStatement[171,212]
            test: Identifier[175,176] name="c"
            consequent: VariableDeclaration[178,192] kind="var"
              declarations: VariableDeclarator[182,191]
                id: Identifier[182,187] name="right"
                init: Literal[190,191] value=2 raw="2"
            alternate: VariableDeclaration[198,212] kind="var"
              declarations: VariableDeclarator[202,211]
                id: Identifier[202,207] name="other"
                init: Literal[210,211] value=3 raw="3"
      body[1]: ReturnStatement[214,234]
        argument: BinaryExpression[221,233] operator="+"
          left: Identifier[221,225] name="left"
          right: Identifier[228,233] name="right"
  body[2]: FunctionDeclaration[237,371]
    id: Identifier[246,261] name="keepAssignments"
    body: BlockStatement[264,371]
      body[0]: IfStatement[267,347]
        test: Identifier[271,272] name="a"
        consequent: IfStatement[274,347]
          test: Identifier[278,279] name="b"
          consequent: VariableDeclaration[281,294] kind="var"
            declarations: VariableDeclarator[285,293]
              id: Identifier[285,289] name="left"
              init: Literal[292,293] value=1 raw="1"
          alternate: IfStatement[300,347]
            test: Identifier[304,305] name="c"
            consequent: VariableDeclaration[307,321] kind="var"
              declarations: VariableDeclarator[311,320]
                id: Identifier[311,316] name="right"
                init: Literal[319,320] value=2 raw="2"
            alternate: ExpressionStatement[327,347]
              expression: SequenceExpression[327,346]
                expressions[0]: AssignmentExpression[327,335] operator="="
                  left: Identifier[327,331] name="left"
                  right: Literal[334,335] value=3 raw="3"
                expressions[1]: AssignmentExpression[337,346] operator="="
                  left: Identifier[337,342] name="right"
                  right: Literal[345,346] value=4 raw="4"
      body[1]: ReturnStatement[349,369]
        argument: BinaryExpression[356,368] operator="+"
          left: Identifier[356,360] name="left"
          right: Identifier[363,368] name="right"
  body[3]: FunctionDeclaration[372,549]
    id: Identifier[381,393] name="keepClassKey"
    body: BlockStatement[396,549]
      body[0]: IfStatement[399,525]
        test: ClassExpression[403,483]
          body: ClassBody[409,483]
            body: MethodDefinition[413,480] computed static kind="method"
              key: ObjectExpression[421,474]
                properties: Property[423,472] method kind="init"
                  key: Identifier[423,431] name="toString"
                  value: FunctionExpression[431,472]
                    body: BlockStatement[434,472]
                      body[0]: ExpressionStatement[436,445]
                        expression: AssignmentExpression[436,444] operator="="
                          left: Identifier[436,440] name="left"
                          right: Literal[443,444] value=3 raw="3"
                      body[1]: ExpressionStatement[446,456]
                        expression: AssignmentExpression[446,455] operator="="
                          left: Identifier[446,451] name="right"
                          right: Literal[454,455] value=4 raw="4"
                      body[2]: ReturnStatement[457,470]
                        argument: Literal[464,469] value="key" raw="\"key\""
              value: FunctionExpression[475,480]
                body: BlockStatement[478,480]
        consequent: IfStatement[485,525]
          test: Identifier[489,490] name="b"
          consequent: VariableDeclaration[492,505] kind="var"
            declarations: VariableDeclarator[496,504]
              id: Identifier[496,500] name="left"
              init: Literal[503,504] value=1 raw="1"
          alternate: VariableDeclaration[511,525] kind="var"
            declarations: VariableDeclarator[515,524]
              id: Identifier[515,520] name="right"
              init: Literal[523,524] value=2 raw="2"
      body[1]: ReturnStatement[527,547]
        argument: BinaryExpression[534,546] operator="+"
          left: Identifier[534,538] name="left"
          right: Identifier[541,546] name="right"
  body[4]: VariableDeclaration[551,570] kind="var"
    declarations[0]: VariableDeclarator[555,563]
      id: Identifier[555,556] name="a"
      init: Literal[559,563] value=true raw="true"
    declarations[1]: VariableDeclarator[565,566]
      id: Identifier[565,566] name="b"
    declarations[2]: VariableDeclarator[568,569]
      id: Identifier[568,569] name="c"
  body[5]: ForOfStatement[571,707]
    left: Identifier[576,577] name="b"
    right: ArrayExpression[581,594]
      elements[0]: Literal[582,587] value=false raw="false"
      elements[1]: Literal[589,593] value=true raw="true"
    body: ForOfStatement[596,707]
      left: Identifier[601,602] name="c"
      right: ArrayExpression[606,619]
        elements[0]: Literal[607,612] value=false raw="false"
        elements[1]: Literal[614,618] value=true raw="true"
      body: BlockStatement[621,707]
        body: ExpressionStatement[624,705]
          expression: CallExpression[624,704]
            callee: MemberExpression[624,635]
              object: Identifier[624,631] name="console"
              property: Identifier[632,635] name="log"
            arguments[0]: CallExpression[636,651]
              callee: Identifier[636,649] name="keepArguments"
            arguments[1]: CallExpression[653,668]
              callee: Identifier[653,666] name="keepOtherLeaf"
            arguments[2]: CallExpression[670,687]
              callee: Identifier[670,685] name="keepAssignments"
            arguments[3]: CallExpression[689,703]
              callee: Identifier[689,701] name="keepClassKey"
```

## prints {"mode":"beautify"}: code

```
throws: Binding arguments in strict mode (2:19)
```

## prints {"compress":{"pure_conversions":false},"mangle":false,"module":false,"sourceType":"script","mode":"minify"}: code

```
function keepArguments(){if(a)if(b)var arguments=1;else var right=2;return arguments+right}function keepOtherLeaf(){if(a)if(b)var left=1;else if(c)var right=2;return left+right}function keepAssignments(){if(a)if(b)var left=1;else if(c)var right=2;else left=3,right=4;return left+right}function keepClassKey(){if(class{static[{toString:()=>(left=3,right=4,"key")}](){}})if(b)var left=1;else var right=2;return left+right}var a=!0,b,c;for(b of[!1,!0])for(c of[!1,!0])console.log(keepArguments(),keepOtherLeaf(),keepAssignments(),keepClassKey());
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":false,"module":false}: code

```
function keepArguments(){if(a)if(b)var arguments=1;else var right=2;return arguments+right}function keepOtherLeaf(){if(a)if(b)var left=1;else if(c)var right=2;return left+right}function keepAssignments(){if(a)if(b)var left=1;else if(c)var right=2;else left=3,right=4;return left+right}function keepClassKey(){if(class{static[{toString:()=>(left=3,right=4,"key")}](){}})if(b)var left=1;else var right=2;return left+right}var a=!0,b,c;for(b of[!1,!0])for(c of[!1,!0])console.log(keepArguments(),keepOtherLeaf(),keepAssignments(),keepClassKey());
```
