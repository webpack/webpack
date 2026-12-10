## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] var[16,19] name[20,21] ,[21,22] name[23,24] ;[24,25] return[26,32] ([33,34] name[34,35] =[36,37] name[38,39] .[39,40] name[40,41] )[41,42] ==/!=/===/!==[43,45] null[46,50] ?[51,52] void[53,57] num[58,59] :[60,61] name[62,63] .[63,64] name[64,65] ;[65,66] }[67,68] function[69,77] name[78,79] ([79,80] name[80,81] )[81,82] {[83,84] return[85,91] ([92,93] name[93,94] =[95,96] name[97,98] .[98,99] name[99,100] )[100,101] ==/!=/===/!==[102,104] null[105,109] ?[110,111] void[112,116] num[117,118] :[119,120] name[121,122] .[122,123] name[123,124] ;[124,125] }[126,127] function[128,136] name[137,138] ([138,139] name[139,140] )[140,141] {[142,143] var[144,147] name[148,149] ;[149,150] return[151,157] ([158,159] name[159,160] =[161,162] name[163,164] .[164,165] name[165,166] )[166,167] ==/!=/===/!==[168,170] null[171,175] ?[176,177] name[178,179] :[180,181] num[182,183] ;[183,184] }[185,186] function[187,195] name[196,197] ([197,198] name[198,199] )[199,200] {[201,202] var[203,206] name[207,208] ;[208,209] return[210,216] ([217,218] name[218,219] _=[220,222] name[223,224] .[224,225] name[225,226] )[226,227] ==/!=/===/!==[228,230] null[231,235] ?[236,237] void[238,242] num[243,244] :[245,246] name[247,248] .[248,249] name[249,250] ;[250,251] }[252,253] function[254,262] name[263,264] ([264,265] name[265,266] )[266,267] {[268,269] var[270,273] name[274,275] ;[275,276] with[277,281] ([282,283] name[283,284] )[284,285] return[286,292] ([293,294] name[294,295] =[296,297] name[298,299] .[299,300] name[300,301] )[301,302] ==/!=/===/!==[303,305] null[306,310] ?[311,312] void[313,317] num[318,319] :[320,321] name[322,323] .[323,324] name[324,325] ;[325,326] }[327,328] function[329,337] name[338,339] ([339,340] name[340,341] )[341,342] {[343,344] var[345,348] name[349,353] ;[353,354] return[355,361] ([362,363] name[363,367] =[368,369] name[370,371] .[371,372] name[372,373] )[373,374] ==/!=/===/!==[375,377] null[378,382] ?[383,384] void[385,389] num[390,391] :[392,393] name[394,398] ([398,399] num[399,400] )[400,401] ;[401,402] }[403,404] function[405,413] name[414,415] ([415,416] name[416,417] ,[417,418] name[419,420] )[420,421] {[422,423] var[424,427] name[428,429] ;[429,430] return[431,437] ([438,439] name[439,440] =[441,442] name[443,444] .[444,445] name[445,446] )[446,447] ==/!=/===/!==[448,450] name[451,452] ?[453,454] void[455,459] num[460,461] :[462,463] name[464,465] .[465,466] name[466,467] ;[467,468] }[469,470] function[471,479] name[480,481] ([481,482] name[482,483] ,[483,484] name[485,486] )[486,487] {[488,489] var[490,493] name[494,495] ;[495,496] return[497,503] ([504,505] name[505,506] =[507,508] name[509,510] .[510,511] name[511,512] )[512,513] ==/!=/===/!==[514,517] null[518,522] ||[523,525] name[526,527] ?[528,529] void[530,534] num[535,536] :[537,538] name[539,540] .[540,541] name[541,542] ;[542,543] }[544,545] function[546,554] name[555,556] ([556,557] name[557,558] )[558,559] {[560,561] var[562,565] name[566,567] ;[567,568] return[569,575] ([576,577] name[577,578] =[579,580] name[581,582] .[582,583] name[583,584] )[584,585] ==/!=/===/!==[586,588] null[589,593] ?[594,595] void[596,600] num[601,602] :[603,604] ([605,606] num[606,607] ,[607,608] name[609,610] .[610,611] name[611,612] )[612,613] ;[613,614] }[615,616] end=617
```

## parses: tree

```
Program[0,617] sourceType="script"
  body[0]: FunctionDeclaration[0,68]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[14,68]
      body[0]: VariableDeclaration[16,25] kind="var"
        declarations[0]: VariableDeclarator[20,21]
          id: Identifier[20,21] name="n"
        declarations[1]: VariableDeclarator[23,24]
          id: Identifier[23,24] name="m"
      body[1]: ReturnStatement[26,66]
        argument: ConditionalExpression[33,65]
          test: BinaryExpression[33,50] operator="=="
            left: AssignmentExpression[34,41] operator="="
              left: Identifier[34,35] name="n"
              right: MemberExpression[38,41]
                object: Identifier[38,39] name="a"
                property: Identifier[40,41] name="x"
            right: Literal[46,50] raw="null"
          consequent: UnaryExpression[53,59] prefix operator="void"
            argument: Literal[58,59] value=0 raw="0"
          alternate: MemberExpression[62,65]
            object: Identifier[62,63] name="m"
            property: Identifier[64,65] name="y"
  body[1]: FunctionDeclaration[69,127]
    id: Identifier[78,79] name="g"
    params: Identifier[80,81] name="a"
    body: BlockStatement[83,127]
      body: ReturnStatement[85,125]
        argument: ConditionalExpression[92,124]
          test: BinaryExpression[92,109] operator="=="
            left: AssignmentExpression[93,100] operator="="
              left: Identifier[93,94] name="x"
              right: MemberExpression[97,100]
                object: Identifier[97,98] name="a"
                property: Identifier[99,100] name="x"
            right: Literal[105,109] raw="null"
          consequent: UnaryExpression[112,118] prefix operator="void"
            argument: Literal[117,118] value=0 raw="0"
          alternate: MemberExpression[121,124]
            object: Identifier[121,122] name="x"
            property: Identifier[123,124] name="y"
  body[2]: FunctionDeclaration[128,186]
    id: Identifier[137,138] name="h"
    params: Identifier[139,140] name="a"
    body: BlockStatement[142,186]
      body[0]: VariableDeclaration[144,150] kind="var"
        declarations: VariableDeclarator[148,149]
          id: Identifier[148,149] name="n"
      body[1]: ReturnStatement[151,184]
        argument: ConditionalExpression[158,183]
          test: BinaryExpression[158,175] operator="!="
            left: AssignmentExpression[159,166] operator="="
              left: Identifier[159,160] name="n"
              right: MemberExpression[163,166]
                object: Identifier[163,164] name="a"
                property: Identifier[165,166] name="x"
            right: Literal[171,175] raw="null"
          consequent: Identifier[178,179] name="m"
          alternate: Literal[182,183] value=7 raw="7"
  body[3]: FunctionDeclaration[187,253]
    id: Identifier[196,197] name="k"
    params: Identifier[198,199] name="a"
    body: BlockStatement[201,253]
      body[0]: VariableDeclaration[203,209] kind="var"
        declarations: VariableDeclarator[207,208]
          id: Identifier[207,208] name="n"
      body[1]: ReturnStatement[210,251]
        argument: ConditionalExpression[217,250]
          test: BinaryExpression[217,235] operator="=="
            left: AssignmentExpression[218,226] operator="+="
              left: Identifier[218,219] name="n"
              right: MemberExpression[223,226]
                object: Identifier[223,224] name="a"
                property: Identifier[225,226] name="x"
            right: Literal[231,235] raw="null"
          consequent: UnaryExpression[238,244] prefix operator="void"
            argument: Literal[243,244] value=0 raw="0"
          alternate: MemberExpression[247,250]
            object: Identifier[247,248] name="n"
            property: Identifier[249,250] name="y"
  body[4]: FunctionDeclaration[254,328]
    id: Identifier[263,264] name="l"
    params: Identifier[265,266] name="a"
    body: BlockStatement[268,328]
      body[0]: VariableDeclaration[270,276] kind="var"
        declarations: VariableDeclarator[274,275]
          id: Identifier[274,275] name="n"
      body[1]: WithStatement[277,326]
        object: Identifier[283,284] name="a"
        body: ReturnStatement[286,326]
          argument: ConditionalExpression[293,325]
            test: BinaryExpression[293,310] operator="=="
              left: AssignmentExpression[294,301] operator="="
                left: Identifier[294,295] name="n"
                right: MemberExpression[298,301]
                  object: Identifier[298,299] name="a"
                  property: Identifier[300,301] name="x"
              right: Literal[306,310] raw="null"
            consequent: UnaryExpression[313,319] prefix operator="void"
              argument: Literal[318,319] value=0 raw="0"
            alternate: MemberExpression[322,325]
              object: Identifier[322,323] name="n"
              property: Identifier[324,325] name="y"
  body[5]: FunctionDeclaration[329,404]
    id: Identifier[338,339] name="r"
    params: Identifier[340,341] name="a"
    body: BlockStatement[343,404]
      body[0]: VariableDeclaration[345,354] kind="var"
        declarations: VariableDeclarator[349,353]
          id: Identifier[349,353] name="eval"
      body[1]: ReturnStatement[355,402]
        argument: ConditionalExpression[362,401]
          test: BinaryExpression[362,382] operator="=="
            left: AssignmentExpression[363,373] operator="="
              left: Identifier[363,367] name="eval"
              right: MemberExpression[370,373]
                object: Identifier[370,371] name="a"
                property: Identifier[372,373] name="x"
            right: Literal[378,382] raw="null"
          consequent: UnaryExpression[385,391] prefix operator="void"
            argument: Literal[390,391] value=0 raw="0"
          alternate: CallExpression[394,401]
            callee: Identifier[394,398] name="eval"
            arguments: Literal[399,400] value=1 raw="1"
  body[6]: FunctionDeclaration[405,470]
    id: Identifier[414,415] name="s"
    params[0]: Identifier[416,417] name="a"
    params[1]: Identifier[419,420] name="b"
    body: BlockStatement[422,470]
      body[0]: VariableDeclaration[424,430] kind="var"
        declarations: VariableDeclarator[428,429]
          id: Identifier[428,429] name="n"
      body[1]: ReturnStatement[431,468]
        argument: ConditionalExpression[438,467]
          test: BinaryExpression[438,452] operator="=="
            left: AssignmentExpression[439,446] operator="="
              left: Identifier[439,440] name="n"
              right: MemberExpression[443,446]
                object: Identifier[443,444] name="a"
                property: Identifier[445,446] name="x"
            right: Identifier[451,452] name="b"
          consequent: UnaryExpression[455,461] prefix operator="void"
            argument: Literal[460,461] value=0 raw="0"
          alternate: MemberExpression[464,467]
            object: Identifier[464,465] name="n"
            property: Identifier[466,467] name="y"
  body[7]: FunctionDeclaration[471,545]
    id: Identifier[480,481] name="t"
    params[0]: Identifier[482,483] name="a"
    params[1]: Identifier[485,486] name="b"
    body: BlockStatement[488,545]
      body[0]: VariableDeclaration[490,496] kind="var"
        declarations: VariableDeclarator[494,495]
          id: Identifier[494,495] name="n"
      body[1]: ReturnStatement[497,543]
        argument: ConditionalExpression[504,542]
          test: LogicalExpression[504,527] operator="||"
            left: BinaryExpression[504,522] operator="==="
              left: AssignmentExpression[505,512] operator="="
                left: Identifier[505,506] name="n"
                right: MemberExpression[509,512]
                  object: Identifier[509,510] name="a"
                  property: Identifier[511,512] name="x"
              right: Literal[518,522] raw="null"
            right: Identifier[526,527] name="b"
          consequent: UnaryExpression[530,536] prefix operator="void"
            argument: Literal[535,536] value=0 raw="0"
          alternate: MemberExpression[539,542]
            object: Identifier[539,540] name="n"
            property: Identifier[541,542] name="y"
  body[8]: FunctionDeclaration[546,616]
    id: Identifier[555,556] name="u"
    params: Identifier[557,558] name="a"
    body: BlockStatement[560,616]
      body[0]: VariableDeclaration[562,568] kind="var"
        declarations: VariableDeclarator[566,567]
          id: Identifier[566,567] name="n"
      body[1]: ReturnStatement[569,614]
        argument: ConditionalExpression[576,613]
          test: BinaryExpression[576,593] operator="=="
            left: AssignmentExpression[577,584] operator="="
              left: Identifier[577,578] name="n"
              right: MemberExpression[581,584]
                object: Identifier[581,582] name="a"
                property: Identifier[583,584] name="x"
            right: Literal[589,593] raw="null"
          consequent: UnaryExpression[596,602] prefix operator="void"
            argument: Literal[601,602] value=0 raw="0"
          alternate: SequenceExpression[606,612]
            expressions[0]: Literal[606,607] value=0 raw="0"
            expressions[1]: MemberExpression[609,612]
              object: Identifier[609,610] name="n"
              property: Identifier[611,612] name="y"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (5:23)
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
function f(a){var m;return a.x==null?void 0:m.y}function g(a){return(x=a.x)==null?void 0:x.y}function h(a){return a.x!=null?m:7}function k(a){var n;return(n+=a.x)==null?void 0:n.y}function l(a){var n;with(a)return(n=a.x)==null?void 0:n.y}function r(a){var eval;return(eval=a.x)==null?void 0:eval(1)}function s(a,b){var n;return(n=a.x)==b?void 0:n.y}function t(a,b){var n;return(n=a.x)===null||b?void 0:n.y}function u(a){var n;return(n=a.x)==null?void 0:n.y}
```
