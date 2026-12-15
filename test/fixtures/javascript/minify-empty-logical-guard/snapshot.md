## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] ([15,16] function[16,24] ([25,26] )[26,27] {[28,29] if[31,33] ([34,35] name[35,40] ++/--[40,42] </>/<=/>=[43,45] num[46,47] )[47,48] return[49,55] ;[55,56] ([58,59] {[59,60] name[61,66] :[66,67] string[68,72|69,71]="ff" .[72,73] name[73,78] ([78,79] string[79,81|80,80]="" )[81,82] .[82,83] name[83,89] }[90,91] )[91,92] ;[92,93] }[94,95] )[95,96] ([96,97] )[97,98] ;[98,99] name[100,107] .[107,108] name[108,111] ([111,112] name[112,117] )[117,118] ;[118,119] name[121,126] =[127,128] num[129,130] ;[130,131] ([132,133] function[133,141] ([142,143] )[143,144] {[145,146] if[148,150] ([151,152] !/~[152,153] name[153,158] ++/--[158,160] )[160,161] return[162,168] ;[168,169] ([171,172] {[172,173] name[174,179] :[179,180] string[181,185|182,184]="ff" .[185,186] name[186,191] ([191,192] string[192,194|193,193]="" )[194,195] .[195,196] name[196,202] }[203,204] )[204,205] ;[205,206] }[207,208] )[208,209] ([209,210] )[210,211] ;[211,212] name[213,220] .[220,221] name[221,224] ([224,225] name[225,230] )[230,231] ;[231,232] var[234,237] name[238,241] =[242,243] [[244,245] ][245,246] ;[246,247] ([248,249] function[249,257] ([258,259] )[259,260] {[261,262] if[264,266] ([267,268] name[268,273] ++/--[273,275] </>/<=/>=[276,278] num[279,280] )[280,281] return[282,288] ;[288,289] ([291,292] {[292,293] name[294,299] :[299,300] string[301,305|302,304]="ff" .[305,306] name[306,311] ([311,312] string[312,314|313,313]="" )[314,315] .[315,316] name[316,322] }[323,324] )[324,325] ;[325,326] ([328,329] {[329,330] name[331,336] :[336,337] string[338,342|339,341]="ff" .[342,343] name[343,348] ([348,349] string[349,351|350,350]="" )[351,352] .[352,353] name[353,359] }[360,361] )[361,362] ;[362,363] }[364,365] )[365,366] ([366,367] )[367,368] ;[368,369] ([370,371] function[371,379] ([380,381] )[381,382] {[383,384] if[386,388] ([389,390] name[390,395] ++/--[395,397] </>/<=/>=[398,399] num[400,401] )[401,402] return[403,409] ;[409,410] ([412,413] {[413,414] name[415,420] :[420,421] string[422,426|423,425]="ff" .[426,427] name[427,432] ([432,433] string[433,435|434,434]="" )[435,436] .[436,437] name[437,443] }[444,445] )[445,446] ;[446,447] name[449,452] .[452,453] name[453,457] ([457,458] string[458,464|459,463]="kept" )[464,465] ;[465,466] ([468,469] {[469,470] name[471,476] :[476,477] string[478,482|479,481]="ff" .[482,483] name[483,488] ([488,489] string[489,491|490,490]="" )[491,492] .[492,493] name[493,499] }[500,501] )[501,502] ;[502,503] }[504,505] )[505,506] ([506,507] )[507,508] ;[508,509] name[510,517] .[517,518] name[518,521] ([521,522] name[522,527] ,[527,528] name[529,532] .[532,533] name[533,537] ([537,538] )[538,539] )[539,540] ;[540,541] end=542
```

## parses: tree

```
Program[0,542] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="count"
      init: Literal[12,13] value=2 raw="2"
  body[1]: ExpressionStatement[15,99]
    expression: CallExpression[15,98]
      callee: FunctionExpression[16,95]
        body: BlockStatement[28,95]
          body[0]: IfStatement[31,56]
            test: BinaryExpression[35,47] operator="<="
              left: UpdateExpression[35,42] operator="--"
                argument: Identifier[35,40] name="count"
              right: Literal[46,47] value=0 raw="0"
            consequent: ReturnStatement[49,56]
          body[1]: ExpressionStatement[58,93]
            expression: ObjectExpression[59,91]
              properties: Property[61,89] kind="init"
                key: Identifier[61,66] name="value"
                value: MemberExpression[68,89]
                  object: CallExpression[68,82]
                    callee: MemberExpression[68,78]
                      object: Literal[68,72] value="ff" raw="\"ff\""
                      property: Identifier[73,78] name="split"
                    arguments: Literal[79,81] raw="\"\""
                  property: Identifier[83,89] name="length"
  body[2]: ExpressionStatement[100,119]
    expression: CallExpression[100,118]
      callee: MemberExpression[100,111]
        object: Identifier[100,107] name="console"
        property: Identifier[108,111] name="log"
      arguments: Identifier[112,117] name="count"
  body[3]: ExpressionStatement[121,131]
    expression: AssignmentExpression[121,130] operator="="
      left: Identifier[121,126] name="count"
      right: Literal[129,130] value=0 raw="0"
  body[4]: ExpressionStatement[132,212]
    expression: CallExpression[132,211]
      callee: FunctionExpression[133,208]
        body: BlockStatement[145,208]
          body[0]: IfStatement[148,169]
            test: UnaryExpression[152,160] prefix operator="!"
              argument: UpdateExpression[153,160] operator="--"
                argument: Identifier[153,158] name="count"
            consequent: ReturnStatement[162,169]
          body[1]: ExpressionStatement[171,206]
            expression: ObjectExpression[172,204]
              properties: Property[174,202] kind="init"
                key: Identifier[174,179] name="value"
                value: MemberExpression[181,202]
                  object: CallExpression[181,195]
                    callee: MemberExpression[181,191]
                      object: Literal[181,185] value="ff" raw="\"ff\""
                      property: Identifier[186,191] name="split"
                    arguments: Literal[192,194] raw="\"\""
                  property: Identifier[196,202] name="length"
  body[5]: ExpressionStatement[213,232]
    expression: CallExpression[213,231]
      callee: MemberExpression[213,224]
        object: Identifier[213,220] name="console"
        property: Identifier[221,224] name="log"
      arguments: Identifier[225,230] name="count"
  body[6]: VariableDeclaration[234,247] kind="var"
    declarations: VariableDeclarator[238,246]
      id: Identifier[238,241] name="log"
      init: ArrayExpression[244,246]
  body[7]: ExpressionStatement[248,369]
    expression: CallExpression[248,368]
      callee: FunctionExpression[249,365]
        body: BlockStatement[261,365]
          body[0]: IfStatement[264,289]
            test: BinaryExpression[268,280] operator="<="
              left: UpdateExpression[268,275] operator="--"
                argument: Identifier[268,273] name="count"
              right: Literal[279,280] value=0 raw="0"
            consequent: ReturnStatement[282,289]
          body[1]: ExpressionStatement[291,326]
            expression: ObjectExpression[292,324]
              properties: Property[294,322] kind="init"
                key: Identifier[294,299] name="value"
                value: MemberExpression[301,322]
                  object: CallExpression[301,315]
                    callee: MemberExpression[301,311]
                      object: Literal[301,305] value="ff" raw="\"ff\""
                      property: Identifier[306,311] name="split"
                    arguments: Literal[312,314] raw="\"\""
                  property: Identifier[316,322] name="length"
          body[2]: ExpressionStatement[328,363]
            expression: ObjectExpression[329,361]
              properties: Property[331,359] kind="init"
                key: Identifier[331,336] name="value"
                value: MemberExpression[338,359]
                  object: CallExpression[338,352]
                    callee: MemberExpression[338,348]
                      object: Literal[338,342] value="ff" raw="\"ff\""
                      property: Identifier[343,348] name="split"
                    arguments: Literal[349,351] raw="\"\""
                  property: Identifier[353,359] name="length"
  body[8]: ExpressionStatement[370,509]
    expression: CallExpression[370,508]
      callee: FunctionExpression[371,505]
        body: BlockStatement[383,505]
          body[0]: IfStatement[386,410]
            test: BinaryExpression[390,401] operator=">"
              left: UpdateExpression[390,397] operator="--"
                argument: Identifier[390,395] name="count"
              right: Literal[400,401] value=0 raw="0"
            consequent: ReturnStatement[403,410]
          body[1]: ExpressionStatement[412,447]
            expression: ObjectExpression[413,445]
              properties: Property[415,443] kind="init"
                key: Identifier[415,420] name="value"
                value: MemberExpression[422,443]
                  object: CallExpression[422,436]
                    callee: MemberExpression[422,432]
                      object: Literal[422,426] value="ff" raw="\"ff\""
                      property: Identifier[427,432] name="split"
                    arguments: Literal[433,435] raw="\"\""
                  property: Identifier[437,443] name="length"
          body[2]: ExpressionStatement[449,466]
            expression: CallExpression[449,465]
              callee: MemberExpression[449,457]
                object: Identifier[449,452] name="log"
                property: Identifier[453,457] name="push"
              arguments: Literal[458,464] value="kept" raw="\"kept\""
          body[3]: ExpressionStatement[468,503]
            expression: ObjectExpression[469,501]
              properties: Property[471,499] kind="init"
                key: Identifier[471,476] name="value"
                value: MemberExpression[478,499]
                  object: CallExpression[478,492]
                    callee: MemberExpression[478,488]
                      object: Literal[478,482] value="ff" raw="\"ff\""
                      property: Identifier[483,488] name="split"
                    arguments: Literal[489,491] raw="\"\""
                  property: Identifier[493,499] name="length"
  body[9]: ExpressionStatement[510,541]
    expression: CallExpression[510,540]
      callee: MemberExpression[510,521]
        object: Identifier[510,517] name="console"
        property: Identifier[518,521] name="log"
      arguments[0]: Identifier[522,527] name="count"
      arguments[1]: CallExpression[529,539]
        callee: MemberExpression[529,537]
          object: Identifier[529,532] name="log"
          property: Identifier[533,537] name="join"
```

## prints {"mode":"beautify"}: code

```
var count = 2;
(
  function() {
    if (count-- <= 0) return;
    ({ value: "ff".split("").length });
  }
)();
console.log(count);
count = 0;
(
  function() {
    if (!count--) return;
    ({ value: "ff".split("").length });
  }
)();
console.log(count);
var log = [];
(
  function() {
    if (count-- <= 0) return;
    ({ value: "ff".split("").length });
    ({ value: "ff".split("").length });
  }
)();
(
  function() {
    if (count-- > 0) return;
    ({ value: "ff".split("").length });
    log.push("kept");
    ({ value: "ff".split("").length });
  }
)();
console.log(count, log.join());
```

## prints {"mode":"minify"}: code

```
var count=2;(function(){if(count--<=0)return;({value:"ff".split("").length})})();console.log(count);count=0;(function(){if(!count--)return;({value:"ff".split("").length})})();console.log(count);var log=[];(function(){if(count--<=0)return;({value:"ff".split("").length});({value:"ff".split("").length})})();(function(){if(count-- >0)return;({value:"ff".split("").length});log.push("kept");({value:"ff".split("").length})})();console.log(count,log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var count=2;(function(){count--<=0||0})();console.log(count),count=0,function(){!count--||0}(),console.log(count);var log=[];(function(){if(!(count--<=0)){}})();(function(){if(!(count-- >0))log.push("kept")})();console.log(count,log.join());
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":true}: code

```
var count=2;(function(){count--<=0||0})();console.log(count),count=0,function(){!count--||0}(),console.log(count);var log=[];(function(){if(!(count--<=0)){}})();(function(){if(!(count-- >0))log.push("kept")})();console.log(count,log.join());
```

## prints {"mode":"minify","compress":{"sequences":false},"mangle":false}: code

```
var count=2;(function(){count--<=0||0})();console.log(count);count=0;(function(){!count--||0})();console.log(count);var log=[];(function(){if(!(count--<=0)){}})();(function(){if(!(count-- >0))log.push("kept")})();console.log(count,log.join());
```

## prints {"mode":"copy"}: code

```
var count = 2;
(function () {
	if (count-- <= 0) return;
	({ value: "ff".split("").length });
})();
console.log(count);

count = 0;
(function () {
	if (!count--) return;
	({ value: "ff".split("").length });
})();
console.log(count);

var log = [];
(function () {
	if (count-- <= 0) return;
	({ value: "ff".split("").length });
	({ value: "ff".split("").length });
})();
(function () {
	if (count-- > 0) return;
	({ value: "ff".split("").length });
	log.push("kept");
	({ value: "ff".split("").length });
})();
console.log(count, log.join());

```
