## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] function[12,20] ([21,22] )[22,23] {[24,25] var[27,30] name[31,32] =[33,34] num[35,36] ,[36,37] name[40,49] =[50,51] num[52,53] ,[53,54] name[57,62] =[63,64] function[65,73] ([74,75] )[75,76] {[77,78] name[82,89] .[89,90] name[90,93] ([93,94] name[94,103] .[103,104] name[104,110] ,[110,111] name[112,121] [[121,122] num[122,123] ][123,124] )[124,125] ;[125,126] }[129,130] ;[130,131] name[133,138] ([138,139] name[139,140] ,[140,141] num[142,143] )[143,144] ;[144,145] }[146,147] ;[147,148] name[149,154] ([154,155] num[155,156] )[156,157] ;[157,158] ([159,160] function[160,168] ([169,170] )[170,171] {[172,173] var[175,178] name[179,184] =[185,186] num[187,188] ,[188,189] name[192,201] =[202,203] num[204,205] ;[205,206] name[208,215] .[215,216] name[216,219] ([219,220] name[220,225] )[225,226] ;[226,227] }[228,229] )[229,230] ([230,231] num[231,232] )[232,233] ;[233,234] ([235,236] function[236,244] ([245,246] )[246,247] {[248,249] var[251,254] name[255,264] =[265,266] num[267,268] ;[268,269] name[271,278] .[278,279] name[279,282] ([282,283] name[283,292] )[292,293] ;[293,294] }[295,296] )[296,297] ([297,298] num[298,299] ,[299,300] num[301,302] )[302,303] ;[303,304] ([305,306] function[306,314] ([315,316] )[316,317] {[318,319] var[321,324] name[325,334] =[335,336] [[337,338] num[338,339] ][339,340] ;[340,341] ([343,344] function[344,352] ([353,354] )[354,355] {[356,357] name[360,367] .[367,368] name[368,371] ([371,372] name[372,381] [[381,382] num[382,383] ][383,384] )[384,385] ;[385,386] }[388,389] )[389,390] ([390,391] num[391,392] )[392,393] ;[393,394] }[395,396] )[396,397] ([397,398] )[398,399] ;[399,400] function[401,409] name[410,417] ([417,418] )[418,419] {[420,421] ([423,424] function[424,432] ([433,434] )[434,435] {[436,437] var[440,443] name[444,449] =[450,451] num[452,453] ,[453,454] name[458,467] =[468,469] num[470,471] ;[471,472] name[475,482] .[482,483] name[483,486] ([486,487] name[487,492] )[492,493] ;[493,494] }[496,497] )[497,498] ([498,499] )[499,500] ;[500,501] name[503,510] .[510,511] name[511,514] ([514,515] name[515,524] .[524,525] name[525,531] )[531,532] ;[532,533] }[534,535] name[536,543] ([543,544] num[544,545] ,[545,546] num[547,548] ,[548,549] num[550,551] )[551,552] ;[552,553] end=554
```

## parses: tree

```
Program[0,554] sourceType="script"
  body[0]: VariableDeclaration[0,148] kind="var"
    declarations: VariableDeclarator[4,147]
      id: Identifier[4,9] name="outer"
      init: FunctionExpression[12,147]
        body: BlockStatement[24,147]
          body[0]: VariableDeclaration[27,131] kind="var"
            declarations[0]: VariableDeclarator[31,36]
              id: Identifier[31,32] name="k"
              init: Literal[35,36] value=7 raw="7"
            declarations[1]: VariableDeclarator[40,53]
              id: Identifier[40,49] name="arguments"
              init: Literal[52,53] value=5 raw="5"
            declarations[2]: VariableDeclarator[57,130]
              id: Identifier[57,62] name="inner"
              init: FunctionExpression[65,130]
                body: BlockStatement[77,130]
                  body: ExpressionStatement[82,126]
                    expression: CallExpression[82,125]
                      callee: MemberExpression[82,93]
                        object: Identifier[82,89] name="console"
                        property: Identifier[90,93] name="log"
                      arguments[0]: MemberExpression[94,110]
                        object: Identifier[94,103] name="arguments"
                        property: Identifier[104,110] name="length"
                      arguments[1]: MemberExpression[112,124] computed
                        object: Identifier[112,121] name="arguments"
                        property: Literal[122,123] value=0 raw="0"
          body[1]: ExpressionStatement[133,145]
            expression: CallExpression[133,144]
              callee: Identifier[133,138] name="inner"
              arguments[0]: Identifier[139,140] name="k"
              arguments[1]: Literal[142,143] value=1 raw="1"
  body[1]: ExpressionStatement[149,158]
    expression: CallExpression[149,157]
      callee: Identifier[149,154] name="outer"
      arguments: Literal[155,156] value=3 raw="3"
  body[2]: ExpressionStatement[159,234]
    expression: CallExpression[159,233]
      callee: FunctionExpression[160,229]
        body: BlockStatement[172,229]
          body[0]: VariableDeclaration[175,206] kind="var"
            declarations[0]: VariableDeclarator[179,188]
              id: Identifier[179,184] name="count"
              init: Literal[187,188] value=1 raw="1"
            declarations[1]: VariableDeclarator[192,205]
              id: Identifier[192,201] name="arguments"
              init: Literal[204,205] value=2 raw="2"
          body[1]: ExpressionStatement[208,227]
            expression: CallExpression[208,226]
              callee: MemberExpression[208,219]
                object: Identifier[208,215] name="console"
                property: Identifier[216,219] name="log"
              arguments: Identifier[220,225] name="count"
      arguments: Literal[231,232] value=4 raw="4"
  body[3]: ExpressionStatement[235,304]
    expression: CallExpression[235,303]
      callee: FunctionExpression[236,296]
        body: BlockStatement[248,296]
          body[0]: VariableDeclaration[251,269] kind="var"
            declarations: VariableDeclarator[255,268]
              id: Identifier[255,264] name="arguments"
              init: Literal[267,268] value=5 raw="5"
          body[1]: ExpressionStatement[271,294]
            expression: CallExpression[271,293]
              callee: MemberExpression[271,282]
                object: Identifier[271,278] name="console"
                property: Identifier[279,282] name="log"
              arguments: Identifier[283,292] name="arguments"
      arguments[0]: Literal[298,299] value=1 raw="1"
      arguments[1]: Literal[301,302] value=2 raw="2"
  body[4]: ExpressionStatement[305,400]
    expression: CallExpression[305,399]
      callee: FunctionExpression[306,396]
        body: BlockStatement[318,396]
          body[0]: VariableDeclaration[321,341] kind="var"
            declarations: VariableDeclarator[325,340]
              id: Identifier[325,334] name="arguments"
              init: ArrayExpression[337,340]
                elements: Literal[338,339] value=9 raw="9"
          body[1]: ExpressionStatement[343,394]
            expression: CallExpression[343,393]
              callee: FunctionExpression[344,389]
                body: BlockStatement[356,389]
                  body: ExpressionStatement[360,386]
                    expression: CallExpression[360,385]
                      callee: MemberExpression[360,371]
                        object: Identifier[360,367] name="console"
                        property: Identifier[368,371] name="log"
                      arguments: MemberExpression[372,384] computed
                        object: Identifier[372,381] name="arguments"
                        property: Literal[382,383] value=0 raw="0"
              arguments: Literal[391,392] value=3 raw="3"
  body[5]: FunctionDeclaration[401,535]
    id: Identifier[410,417] name="wrapper"
    body: BlockStatement[420,535]
      body[0]: ExpressionStatement[423,501]
        expression: CallExpression[423,500]
          callee: FunctionExpression[424,497]
            body: BlockStatement[436,497]
              body[0]: VariableDeclaration[440,472] kind="var"
                declarations[0]: VariableDeclarator[444,453]
                  id: Identifier[444,449] name="value"
                  init: Literal[452,453] value=1 raw="1"
                declarations[1]: VariableDeclarator[458,471]
                  id: Identifier[458,467] name="arguments"
                  init: Literal[470,471] value=2 raw="2"
              body[1]: ExpressionStatement[475,494]
                expression: CallExpression[475,493]
                  callee: MemberExpression[475,486]
                    object: Identifier[475,482] name="console"
                    property: Identifier[483,486] name="log"
                  arguments: Identifier[487,492] name="value"
      body[1]: ExpressionStatement[503,533]
        expression: CallExpression[503,532]
          callee: MemberExpression[503,514]
            object: Identifier[503,510] name="console"
            property: Identifier[511,514] name="log"
          arguments: MemberExpression[515,531]
            object: Identifier[515,524] name="arguments"
            property: Identifier[525,531] name="length"
  body[6]: ExpressionStatement[536,553]
    expression: CallExpression[536,552]
      callee: Identifier[536,543] name="wrapper"
      arguments[0]: Literal[544,545] value=1 raw="1"
      arguments[1]: Literal[547,548] value=2 raw="2"
      arguments[2]: Literal[550,551] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
throws: Binding arguments in strict mode (3:2)
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
(function(){console.log(arguments.length,arguments[0])})(7,1);console.log(1),function(){var arguments=5;console.log(arguments)}(1,2);(function(){console.log(arguments[0])})(3);(function(){console.log(1),console.log(arguments.length)})(1,2,3);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var outer=function(){(function(){console.log(arguments.length,arguments[0])})(7,1)};outer(3),console.log(1),function(){var arguments=5;console.log(arguments)}(1,2);(function(){console.log(arguments[0])})(3);function wrapper(){console.log(1),console.log(arguments.length)}wrapper(1,2,3);
```
