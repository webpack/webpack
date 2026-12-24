## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] string[11,17|12,16]="text" ,[17,18] name[20,25] =[26,27] string[28,31|29,30]="2" ;[31,32] var[33,36] name[37,43] =[44,45] ([46,47] name[47,52] ,[52,53] name[54,60] )[60,61] =>[62,64] !/~[65,66] !/~[66,67] ([67,68] name[68,73] ?[74,75] !/~[76,77] num[77,78] :[79,80] name[81,87] )[87,88] ;[88,89] var[90,93] name[94,101] =[102,103] ([104,105] name[105,110] ,[110,111] name[112,118] )[118,119] =>[120,122] !/~[123,124] !/~[124,125] ([125,126] name[126,131] ?[132,133] !/~[134,135] num[135,136] :[137,138] name[139,145] )[145,146] ;[146,147] var[148,151] name[152,160] =[161,162] ([163,164] name[164,169] ,[169,170] name[171,177] )[177,178] =>[179,181] !/~[182,183] !/~[183,184] ([184,185] name[185,190] ?[191,192] !/~[193,194] num[194,195] :[196,197] name[198,204] </>/<=/>=[205,206] num[207,208] )[208,209] ;[209,210] var[211,214] name[215,220] =[221,222] ([223,224] name[224,229] ,[229,230] name[231,237] )[237,238] =>[239,241] !/~[242,243] !/~[243,244] ([244,245] name[245,250] </>/<=/>=[251,252] num[253,254] ||[255,257] ([258,259] name[259,265] ,[265,266] !/~[267,268] num[268,269] )[269,270] )[270,271] ;[271,272] name[273,280] .[280,281] name[281,284] ([284,285] name[287,293] ([293,294] name[294,298] ,[298,299] num[300,301] )[301,302] ,[302,303] name[305,311] ([311,312] num[312,313] ,[313,314] name[315,319] )[319,320] ,[320,321] name[323,330] ([330,331] num[331,332] ,[332,333] name[334,338] )[338,339] ,[339,340] name[342,350] ([350,351] name[351,355] ,[355,356] num[357,358] )[358,359] ,[359,360] name[362,367] ([367,368] name[368,372] ,[372,373] num[374,375] )[375,376] )[377,378] ;[378,379] name[380,387] .[387,388] name[388,391] ([391,392] !/~[394,395] !/~[395,396] ([396,397] void[397,401] num[402,403] ||[404,406] !/~[407,408] num[408,409] )[409,410] ,[410,411] !/~[413,414] !/~[414,415] ([415,416] name[416,420] </>/<=/>=[421,422] num[423,424] ||[425,427] !/~[428,429] num[429,430] )[430,431] ,[431,432] !/~[434,435] !/~[435,436] ([436,437] name[437,442] </>/<=/>=[443,444] num[445,446] &&[447,449] !/~[450,451] num[451,452] )[452,453] ,[453,454] !/~[456,457] !/~[457,458] ([458,459] name[459,463] ?[464,465] !/~[466,467] num[467,468] :[469,470] name[471,476] </>/<=/>=[477,478] num[479,480] )[480,481] ,[481,482] !/~[484,485] !/~[485,486] ([486,487] void[487,491] num[492,493] ||[494,496] ([497,498] name[498,502] ?[503,504] !/~[505,506] num[506,507] :[508,509] !/~[510,511] num[511,512] )[512,513] )[513,514] ,[514,515] !/~[517,518] !/~[518,519] ([519,520] void[520,524] num[525,526] ||[527,529] delete[530,536] num[537,538] )[538,539] ,[539,540] !/~[543,544] !/~[544,545] ([545,546] void[546,550] num[551,552] ||[553,555] !/~[556,557] num[557,558] )[558,559] ==/!=/===/!==[560,563] name[564,568] )[569,570] ;[570,571] if[572,574] ([575,576] !/~[576,577] !/~[577,578] ([578,579] name[579,583] ?[584,585] !/~[586,587] num[587,588] :[589,590] name[591,596] </>/<=/>=[597,598] num[599,600] )[600,601] ==/!=/===/!==[602,605] !/~[606,607] num[607,608] )[608,609] name[610,617] .[617,618] name[618,621] ([621,622] string[622,628|623,627]="same" )[628,629] ;[629,630] end=631
```

## parses: tree

```
Program[0,631] sourceType="module"
  body[0]: VariableDeclaration[0,32] kind="var"
    declarations[0]: VariableDeclarator[4,17]
      id: Identifier[4,8] name="held"
      init: Literal[11,17] value="text" raw="\"text\""
    declarations[1]: VariableDeclarator[20,31]
      id: Identifier[20,25] name="other"
      init: Literal[28,31] value="2" raw="\"2\""
  body[1]: VariableDeclaration[33,89] kind="var"
    declarations: VariableDeclarator[37,88]
      id: Identifier[37,43] name="either"
      init: ArrowFunctionExpression[46,88] expression
        params[0]: Identifier[47,52] name="first"
        params[1]: Identifier[54,60] name="second"
        body: UnaryExpression[65,88] prefix operator="!"
          argument: UnaryExpression[66,88] prefix operator="!"
            argument: ConditionalExpression[68,87]
              test: Identifier[68,73] name="first"
              consequent: UnaryExpression[76,78] prefix operator="!"
                argument: Literal[77,78] value=0 raw="0"
              alternate: Identifier[81,87] name="second"
  body[2]: VariableDeclaration[90,147] kind="var"
    declarations: VariableDeclarator[94,146]
      id: Identifier[94,101] name="neither"
      init: ArrowFunctionExpression[104,146] expression
        params[0]: Identifier[105,110] name="first"
        params[1]: Identifier[112,118] name="second"
        body: UnaryExpression[123,146] prefix operator="!"
          argument: UnaryExpression[124,146] prefix operator="!"
            argument: ConditionalExpression[126,145]
              test: Identifier[126,131] name="first"
              consequent: UnaryExpression[134,136] prefix operator="!"
                argument: Literal[135,136] value=1 raw="1"
              alternate: Identifier[139,145] name="second"
  body[3]: VariableDeclaration[148,210] kind="var"
    declarations: VariableDeclarator[152,209]
      id: Identifier[152,160] name="compared"
      init: ArrowFunctionExpression[163,209] expression
        params[0]: Identifier[164,169] name="first"
        params[1]: Identifier[171,177] name="second"
        body: UnaryExpression[182,209] prefix operator="!"
          argument: UnaryExpression[183,209] prefix operator="!"
            argument: ConditionalExpression[185,208]
              test: Identifier[185,190] name="first"
              consequent: UnaryExpression[193,195] prefix operator="!"
                argument: Literal[194,195] value=0 raw="0"
              alternate: BinaryExpression[198,208] operator="<"
                left: Identifier[198,204] name="second"
                right: Literal[207,208] value=3 raw="3"
  body[4]: VariableDeclaration[211,272] kind="var"
    declarations: VariableDeclarator[215,271]
      id: Identifier[215,220] name="ended"
      init: ArrowFunctionExpression[223,271] expression
        params[0]: Identifier[224,229] name="first"
        params[1]: Identifier[231,237] name="second"
        body: UnaryExpression[242,271] prefix operator="!"
          argument: UnaryExpression[243,271] prefix operator="!"
            argument: LogicalExpression[245,270] operator="||"
              left: BinaryExpression[245,254] operator="<"
                left: Identifier[245,250] name="first"
                right: Literal[253,254] value=3 raw="3"
              right: SequenceExpression[259,269]
                expressions[0]: Identifier[259,265] name="second"
                expressions[1]: UnaryExpression[267,269] prefix operator="!"
                  argument: Literal[268,269] value=0 raw="0"
  body[5]: ExpressionStatement[273,379]
    expression: CallExpression[273,378]
      callee: MemberExpression[273,284]
        object: Identifier[273,280] name="console"
        property: Identifier[281,284] name="log"
      arguments[0]: CallExpression[287,302]
        callee: Identifier[287,293] name="either"
        arguments[0]: Identifier[294,298] name="held"
        arguments[1]: Literal[300,301] value=0 raw="0"
      arguments[1]: CallExpression[305,320]
        callee: Identifier[305,311] name="either"
        arguments[0]: Literal[312,313] value=0 raw="0"
        arguments[1]: Identifier[315,319] name="held"
      arguments[2]: CallExpression[323,339]
        callee: Identifier[323,330] name="neither"
        arguments[0]: Literal[331,332] value=0 raw="0"
        arguments[1]: Identifier[334,338] name="held"
      arguments[3]: CallExpression[342,359]
        callee: Identifier[342,350] name="compared"
        arguments[0]: Identifier[351,355] name="held"
        arguments[1]: Literal[357,358] value=1 raw="1"
      arguments[4]: CallExpression[362,376]
        callee: Identifier[362,367] name="ended"
        arguments[0]: Identifier[368,372] name="held"
        arguments[1]: Literal[374,375] value=1 raw="1"
  body[6]: ExpressionStatement[380,571]
    expression: CallExpression[380,570]
      callee: MemberExpression[380,391]
        object: Identifier[380,387] name="console"
        property: Identifier[388,391] name="log"
      arguments[0]: UnaryExpression[394,410] prefix operator="!"
        argument: UnaryExpression[395,410] prefix operator="!"
          argument: LogicalExpression[397,409] operator="||"
            left: UnaryExpression[397,403] prefix operator="void"
              argument: Literal[402,403] value=0 raw="0"
            right: UnaryExpression[407,409] prefix operator="!"
              argument: Literal[408,409] value=0 raw="0"
      arguments[1]: UnaryExpression[413,431] prefix operator="!"
        argument: UnaryExpression[414,431] prefix operator="!"
          argument: LogicalExpression[416,430] operator="||"
            left: BinaryExpression[416,424] operator="<"
              left: Identifier[416,420] name="held"
              right: Literal[423,424] value=3 raw="3"
            right: UnaryExpression[428,430] prefix operator="!"
              argument: Literal[429,430] value=0 raw="0"
      arguments[2]: UnaryExpression[434,453] prefix operator="!"
        argument: UnaryExpression[435,453] prefix operator="!"
          argument: LogicalExpression[437,452] operator="&&"
            left: BinaryExpression[437,446] operator="<"
              left: Identifier[437,442] name="other"
              right: Literal[445,446] value=3 raw="3"
            right: UnaryExpression[450,452] prefix operator="!"
              argument: Literal[451,452] value=1 raw="1"
      arguments[3]: UnaryExpression[456,481] prefix operator="!"
        argument: UnaryExpression[457,481] prefix operator="!"
          argument: ConditionalExpression[459,480]
            test: Identifier[459,463] name="held"
            consequent: UnaryExpression[466,468] prefix operator="!"
              argument: Literal[467,468] value=0 raw="0"
            alternate: BinaryExpression[471,480] operator="<"
              left: Identifier[471,476] name="other"
              right: Literal[479,480] value=3 raw="3"
      arguments[4]: UnaryExpression[484,514] prefix operator="!"
        argument: UnaryExpression[485,514] prefix operator="!"
          argument: LogicalExpression[487,513] operator="||"
            left: UnaryExpression[487,493] prefix operator="void"
              argument: Literal[492,493] value=0 raw="0"
            right: ConditionalExpression[498,512]
              test: Identifier[498,502] name="held"
              consequent: UnaryExpression[505,507] prefix operator="!"
                argument: Literal[506,507] value=0 raw="0"
              alternate: UnaryExpression[510,512] prefix operator="!"
                argument: Literal[511,512] value=1 raw="1"
      arguments[5]: UnaryExpression[517,539] prefix operator="!"
        argument: UnaryExpression[518,539] prefix operator="!"
          argument: LogicalExpression[520,538] operator="||"
            left: UnaryExpression[520,526] prefix operator="void"
              argument: Literal[525,526] value=0 raw="0"
            right: UnaryExpression[530,538] prefix operator="delete"
              argument: Literal[537,538] value=1 raw="1"
      arguments[6]: BinaryExpression[543,568] operator="==="
        left: UnaryExpression[543,559] prefix operator="!"
          argument: UnaryExpression[544,559] prefix operator="!"
            argument: LogicalExpression[546,558] operator="||"
              left: UnaryExpression[546,552] prefix operator="void"
                argument: Literal[551,552] value=0 raw="0"
              right: UnaryExpression[556,558] prefix operator="!"
                argument: Literal[557,558] value=0 raw="0"
        right: Identifier[564,568] name="held"
  body[7]: IfStatement[572,630]
    test: BinaryExpression[576,608] operator="==="
      left: UnaryExpression[576,601] prefix operator="!"
        argument: UnaryExpression[577,601] prefix operator="!"
          argument: ConditionalExpression[579,600]
            test: Identifier[579,583] name="held"
            consequent: UnaryExpression[586,588] prefix operator="!"
              argument: Literal[587,588] value=0 raw="0"
            alternate: BinaryExpression[591,600] operator="<"
              left: Identifier[591,596] name="other"
              right: Literal[599,600] value=3 raw="3"
      right: UnaryExpression[606,608] prefix operator="!"
        argument: Literal[607,608] value=0 raw="0"
    consequent: ExpressionStatement[610,630]
      expression: CallExpression[610,629]
        callee: MemberExpression[610,621]
          object: Identifier[610,617] name="console"
          property: Identifier[618,621] name="log"
        arguments: Literal[622,628] value="same" raw="\"same\""
```

## prints {"mode":"beautify"}: code

```
var held = "text", other = "2";
var either = (first, second) => !!(first ? !0 : second);
var neither = (first, second) => !!(first ? !1 : second);
var compared = (first, second) => !!(first ? !0 : second < 3);
var ended = (first, second) => !!(first < 3 || (second, !0));
console.log(
  either(held, 0),
  either(0, held),
  neither(0, held),
  compared(held, 1),
  ended(held, 1)
);
console.log(
  !!(void 0 || !0),
  !!(held < 3 || !0),
  !!(other < 3 && !1),
  !!(held ? !0 : other < 3),
  !!(void 0 || (held ? !0 : !1)),
  !!(void 0 || delete 1),
  !!(void 0 || !0) === held
);
if (!!(held ? !0 : other < 3) === !0) console.log("same");
```

## prints {"mode":"minify"}: code

```
var held="text",other="2";var either=(first,second)=>!!(first?!0:second);var neither=(first,second)=>!!(first?!1:second);var compared=(first,second)=>!!(first?!0:second<3);var ended=(first,second)=>!!(first<3||(second,!0));console.log(either(held,0),either(0,held),neither(0,held),compared(held,1),ended(held,1));console.log(!!(void 0||!0),!!(held<3||!0),!!(other<3&&!1),!!(held?!0:other<3),!!(void 0||(held?!0:!1)),!!(void 0||delete 1),!!(void 0||!0)===held);if(!!(held?!0:other<3)===!0)console.log("same");
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var held="text",other="2",either=(e,d)=>!!(e||d),neither=(e,d)=>!!(!e&&d),compared=(e,d)=>!!(e||d<3),ended=(e,d)=>!!(e<3||(d,!0));console.log(either(held,0),either(0,held),neither(0,held),compared(held,1),ended(held,1)),console.log(!!1,!!(held<3||1),!!(other<3&&0),!!(held||other<3),!!(held),!!1,!!1===held),!!(held||other<3)===!0&&console.log("same");
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var held="text",either=(first,second)=>!!(first||second);console.log(either(held,0),either(0,held),!0,!0,!0),console.log(!!1,!0,!1,!0,!!(1),!!1,!!1===held),console.log("same");
```

## prints {"mode":"copy"}: code

```
var held = "text",
	other = "2";
var either = (first, second) => !!(first ? !0 : second);
var neither = (first, second) => !!(first ? !1 : second);
var compared = (first, second) => !!(first ? !0 : second < 3);
var ended = (first, second) => !!(first < 3 || (second, !0));
console.log(
	either(held, 0),
	either(0, held),
	neither(0, held),
	compared(held, 1),
	ended(held, 1)
);
console.log(
	!!(void 0 || !0),
	!!(held < 3 || !0),
	!!(other < 3 && !1),
	!!(held ? !0 : other < 3),
	!!(void 0 || (held ? !0 : !1)),
	!!(void 0 || delete 1),

	!!(void 0 || !0) === held
);
if (!!(held ? !0 : other < 3) === !0) console.log("same");

```
