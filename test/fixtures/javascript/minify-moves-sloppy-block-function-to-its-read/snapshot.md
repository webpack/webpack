## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] {[12,13] name[15,22] :[22,23] function[24,32] ([33,34] )[34,35] {[36,37] {[40,41] const[45,50] name[51,52] =[53,54] name[55,56] ([56,57] )[57,58] ;[58,59] name[63,64] .[64,65] name[65,66] =[67,68] name[69,70] ;[70,71] return[75,81] name[82,83] .[83,84] name[84,85] ==/!=/===/!==[86,89] name[90,91] ;[91,92] function[96,104] name[105,106] ([106,107] )[107,108] {[109,110] return[115,121] {[122,123] }[123,124] ;[124,125] }[129,130] }[133,134] }[136,137] ,[137,138] name[140,147] :[147,148] function[149,157] ([158,159] )[159,160] {[161,162] try[165,168] {[169,170] throw[174,179] num[180,181] ;[181,182] }[185,186] catch[187,192] ([193,194] name[194,195] )[195,196] {[197,198] function[202,210] name[211,212] ([212,213] )[213,214] {[215,216] return[221,227] num[228,229] ;[229,230] }[234,235] return[239,245] name[246,247] ([247,248] )[248,249] +/-[250,251] name[252,253] ;[253,254] }[257,258] }[260,261] ,[261,262] name[264,275] :[275,276] function[277,285] ([286,287] )[287,288] {[289,290] {[293,294] function[298,306] name[307,308] ([308,309] )[309,310] {[311,312] return[317,323] num[324,325] ;[325,326] }[330,331] }[334,335] return[338,344] name[345,346] ([346,347] )[347,348] ;[348,349] }[351,352] ,[352,353] name[355,365] :[365,366] function[367,375] ([376,377] )[377,378] {[379,380] var[383,386] name[387,388] =[389,390] typeof[391,397] name[398,399] ;[399,400] {[403,404] function[408,416] name[417,418] ([418,419] )[419,420] {[421,422] return[427,433] num[434,435] ;[435,436] }[440,441] }[444,445] return[448,454] name[455,456] +/-[457,458] typeof[459,465] name[466,467] ;[467,468] }[470,471] ,[471,472] name[474,487] :[487,488] function[489,497] ([498,499] )[499,500] {[501,502] {[505,506] {[510,511] var[516,519] name[520,521] =[522,523] name[524,525] ([525,526] )[526,527] ;[527,528] function[533,541] name[542,543] ([543,544] )[544,545] {[546,547] return[553,559] num[560,561] ;[561,562] }[567,568] }[572,573] function[577,585] name[586,587] ([587,588] )[588,589] {[590,591] return[596,602] num[603,604] ;[604,605] }[609,610] return[614,620] name[621,622] +/-[623,624] name[625,626] ([626,627] )[627,628] ;[628,629] }[632,633] }[635,636] ,[636,637] name[639,645] :[645,646] function[647,655] ([656,657] )[657,658] {[659,660] var[663,666] name[667,670] =[671,672] [[673,674] ][674,675] ;[675,676] for[679,682] ([683,684] var[684,687] name[688,689] =[690,691] num[692,693] ;[693,694] name[695,696] </>/<=/>=[697,698] num[699,700] ;[700,701] name[702,703] ++/--[703,705] )[705,706] {[707,708] name[712,715] .[715,716] name[716,720] ([720,721] name[721,722] ([722,723] )[723,724] )[724,725] ;[725,726] function[730,738] name[739,740] ([740,741] )[741,742] {[743,744] return[749,755] name[756,757] ;[757,758] }[762,763] }[766,767] return[770,776] name[777,780] .[780,781] name[781,785] ([785,786] )[786,787] ;[787,788] }[790,791] }[792,793] ;[793,794] for[795,798] ([799,800] var[800,803] name[804,808] in[809,811] name[812,817] )[817,818] name[819,826] .[826,827] name[827,830] ([830,831] name[831,835] ,[835,836] name[837,842] [[842,843] name[843,847] ][847,848] ([848,849] )[849,850] )[850,851] ;[851,852] comment[853,914|855,914|853,855]// name[915,922] .[922,923] name[923,926] ([926,927] delete[927,933] name[934,938] )[938,939] ;[939,940] end=941
```

## parses: tree

```
Program[0,941] sourceType="script"
  body[0]: VariableDeclaration[0,794] kind="var"
    declarations: VariableDeclarator[4,793]
      id: Identifier[4,9] name="cases"
      init: ObjectExpression[12,793]
        properties[0]: Property[15,137] kind="init"
          key: Identifier[15,22] name="inBlock"
          value: FunctionExpression[24,137]
            body: BlockStatement[36,137]
              body: BlockStatement[40,134]
                body[0]: VariableDeclaration[45,59] kind="const"
                  declarations: VariableDeclarator[51,58]
                    id: Identifier[51,52] name="a"
                    init: CallExpression[55,58]
                      callee: Identifier[55,56] name="g"
                body[1]: ExpressionStatement[63,71]
                  expression: AssignmentExpression[63,70] operator="="
                    left: MemberExpression[63,66]
                      object: Identifier[63,64] name="a"
                      property: Identifier[65,66] name="x"
                    right: Identifier[69,70] name="a"
                body[2]: ReturnStatement[75,92]
                  argument: BinaryExpression[82,91] operator="==="
                    left: MemberExpression[82,85]
                      object: Identifier[82,83] name="a"
                      property: Identifier[84,85] name="x"
                    right: Identifier[90,91] name="a"
                body[3]: FunctionDeclaration[96,130]
                  id: Identifier[105,106] name="g"
                  body: BlockStatement[109,130]
                    body: ReturnStatement[115,125]
                      argument: ObjectExpression[122,124]
        properties[1]: Property[140,261] kind="init"
          key: Identifier[140,147] name="inCatch"
          value: FunctionExpression[149,261]
            body: BlockStatement[161,261]
              body: TryStatement[165,258]
                block: BlockStatement[169,186]
                  body: ThrowStatement[174,182]
                    argument: Literal[180,181] value=0 raw="0"
                handler: CatchClause[187,258]
                  param: Identifier[194,195] name="e"
                  body: BlockStatement[197,258]
                    body[0]: FunctionDeclaration[202,235]
                      id: Identifier[211,212] name="g"
                      body: BlockStatement[215,235]
                        body: ReturnStatement[221,230]
                          argument: Literal[228,229] value=1 raw="1"
                    body[1]: ReturnStatement[239,254]
                      argument: BinaryExpression[246,253] operator="+"
                        left: CallExpression[246,249]
                          callee: Identifier[246,247] name="g"
                        right: Identifier[252,253] name="e"
        properties[2]: Property[264,352] kind="init"
          key: Identifier[264,275] name="readOutside"
          value: FunctionExpression[277,352]
            body: BlockStatement[289,352]
              body[0]: BlockStatement[293,335]
                body: FunctionDeclaration[298,331]
                  id: Identifier[307,308] name="g"
                  body: BlockStatement[311,331]
                    body: ReturnStatement[317,326]
                      argument: Literal[324,325] value=2 raw="2"
              body[1]: ReturnStatement[338,349]
                argument: CallExpression[345,348]
                  callee: Identifier[345,346] name="g"
        properties[3]: Property[355,471] kind="init"
          key: Identifier[355,365] name="readBefore"
          value: FunctionExpression[367,471]
            body: BlockStatement[379,471]
              body[0]: VariableDeclaration[383,400] kind="var"
                declarations: VariableDeclarator[387,399]
                  id: Identifier[387,388] name="r"
                  init: UnaryExpression[391,399] prefix operator="typeof"
                    argument: Identifier[398,399] name="g"
              body[1]: BlockStatement[403,445]
                body: FunctionDeclaration[408,441]
                  id: Identifier[417,418] name="g"
                  body: BlockStatement[421,441]
                    body: ReturnStatement[427,436]
                      argument: Literal[434,435] value=3 raw="3"
              body[2]: ReturnStatement[448,468]
                argument: BinaryExpression[455,467] operator="+"
                  left: Identifier[455,456] name="r"
                  right: UnaryExpression[459,467] prefix operator="typeof"
                    argument: Identifier[466,467] name="g"
        properties[4]: Property[474,636] kind="init"
          key: Identifier[474,487] name="declaredTwice"
          value: FunctionExpression[489,636]
            body: BlockStatement[501,636]
              body: BlockStatement[505,633]
                body[0]: BlockStatement[510,573]
                  body[0]: VariableDeclaration[516,528] kind="var"
                    declarations: VariableDeclarator[520,527]
                      id: Identifier[520,521] name="r"
                      init: CallExpression[524,527]
                        callee: Identifier[524,525] name="g"
                  body[1]: FunctionDeclaration[533,568]
                    id: Identifier[542,543] name="g"
                    body: BlockStatement[546,568]
                      body: ReturnStatement[553,562]
                        argument: Literal[560,561] value=4 raw="4"
                body[1]: FunctionDeclaration[577,610]
                  id: Identifier[586,587] name="g"
                  body: BlockStatement[590,610]
                    body: ReturnStatement[596,605]
                      argument: Literal[603,604] value=5 raw="5"
                body[2]: ReturnStatement[614,629]
                  argument: BinaryExpression[621,628] operator="+"
                    left: Identifier[621,622] name="r"
                    right: CallExpression[625,628]
                      callee: Identifier[625,626] name="g"
        properties[5]: Property[639,791] kind="init"
          key: Identifier[639,645] name="inLoop"
          value: FunctionExpression[647,791]
            body: BlockStatement[659,791]
              body[0]: VariableDeclaration[663,676] kind="var"
                declarations: VariableDeclarator[667,675]
                  id: Identifier[667,670] name="out"
                  init: ArrayExpression[673,675]
              body[1]: ForStatement[679,767]
                init: VariableDeclaration[684,693] kind="var"
                  declarations: VariableDeclarator[688,693]
                    id: Identifier[688,689] name="i"
                    init: Literal[692,693] value=0 raw="0"
                test: BinaryExpression[695,700] operator="<"
                  left: Identifier[695,696] name="i"
                  right: Literal[699,700] value=2 raw="2"
                update: UpdateExpression[702,705] operator="++"
                  argument: Identifier[702,703] name="i"
                body: BlockStatement[707,767]
                  body[0]: ExpressionStatement[712,726]
                    expression: CallExpression[712,725]
                      callee: MemberExpression[712,720]
                        object: Identifier[712,715] name="out"
                        property: Identifier[716,720] name="push"
                      arguments: CallExpression[721,724]
                        callee: Identifier[721,722] name="g"
                  body[1]: FunctionDeclaration[730,763]
                    id: Identifier[739,740] name="g"
                    body: BlockStatement[743,763]
                      body: ReturnStatement[749,758]
                        argument: Identifier[756,757] name="i"
              body[2]: ReturnStatement[770,788]
                argument: CallExpression[777,787]
                  callee: MemberExpression[777,785]
                    object: Identifier[777,780] name="out"
                    property: Identifier[781,785] name="join"
  body[1]: ForInStatement[795,852]
    left: VariableDeclaration[800,808] kind="var"
      declarations: VariableDeclarator[804,808]
        id: Identifier[804,808] name="name"
    right: Identifier[812,817] name="cases"
    body: ExpressionStatement[819,852]
      expression: CallExpression[819,851]
        callee: MemberExpression[819,830]
          object: Identifier[819,826] name="console"
          property: Identifier[827,830] name="log"
        arguments[0]: Identifier[831,835] name="name"
        arguments[1]: CallExpression[837,850]
          callee: MemberExpression[837,848] computed
            object: Identifier[837,842] name="cases"
            property: Identifier[843,847] name="name"
  body[2]: ExpressionStatement[915,940]
    expression: CallExpression[915,939]
      callee: MemberExpression[915,926]
        object: Identifier[915,922] name="console"
        property: Identifier[923,926] name="log"
      arguments: UnaryExpression[927,938] prefix operator="delete"
        argument: Identifier[934,938] name="name"
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (66:12)
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var cases={inBlock:function(){{let n={};return n.x=n,n.x===n}},inCatch:function(){try{throw 0}catch(n){return 1+n}},readOutside:function(){{function n(){return 2}}return n()},readBefore:function(){var n=typeof r;{function r(){return 3}}return n+typeof r},declaredTwice:function(){{{var n=r();function r(){return 4}}function r(){return 5}return n+r()}},inLoop:function(){for(var n=[],r=0;r<2;r++)n.push(r);return n.join()}};for(var name in cases)console.log(name,cases[name]());console.log(delete name);
```
