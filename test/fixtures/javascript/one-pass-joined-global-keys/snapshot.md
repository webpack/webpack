## tokenizes: tokens

```
comment[0,81|2,81|0,2]// var[82,85] name[86,87] =[88,89] {[90,91] }[91,92] ;[92,93] name[94,95] [[95,96] name[96,99] ][99,100] =[101,102] num[103,104] ;[104,105] name[106,107] [[107,108] num[108,109] /[110,111] num[112,113] ][113,114] =[115,116] num[117,118] ;[118,119] name[120,121] [[121,122] name[122,131] ][131,132] =[133,134] num[135,136] ;[136,137] name[138,139] [[139,140] name[140,148] ][148,149] =[150,151] num[152,153] ;[153,154] name[155,156] [[156,157] num[157,158] /[159,160] num[161,162] ][162,163] =[164,165] num[166,167] ;[167,168] name[169,176] .[176,177] name[177,180] ([180,181] name[181,182] [[182,183] name[183,186] ][186,187] ,[187,188] name[189,190] .[190,191] name[191,194] ,[194,195] name[196,197] [[197,198] name[198,207] ][207,208] ,[208,209] name[210,211] [[211,212] name[212,220] ][220,221] ,[221,222] name[223,229] .[229,230] name[230,234] ([234,235] name[235,236] )[236,237] .[237,238] name[238,242] ([242,243] )[243,244] )[244,245] ;[245,246] function[247,255] name[256,261] ([261,262] )[262,263] {[264,265] var[267,270] name[271,272] =[273,274] {[275,276] }[276,277] ;[277,278] name[280,281] [[281,282] num[282,283] /[284,285] num[286,287] ][287,288] =[289,290] num[291,292] ;[292,293] name[295,296] [[296,297] name[297,306] ][306,307] =[308,309] num[310,311] ;[311,312] return[314,320] [[321,322] name[322,323] [[323,324] name[324,327] ][327,328] ,[328,329] name[330,331] [[331,332] void[332,336] num[337,338] ][338,339] ,[339,340] name[341,347] .[347,348] name[348,352] ([352,353] name[353,354] )[354,355] .[355,356] name[356,360] ([360,361] )[361,362] ][362,363] .[363,364] name[364,368] ([368,369] )[369,370] ;[370,371] }[372,373] name[374,381] .[381,382] name[382,385] ([385,386] name[386,391] ([391,392] )[392,393] )[393,394] ;[394,395] name[396,403] .[403,404] name[404,407] ([407,408] name[408,414] .[414,415] name[415,419] ([419,420] {[420,421] [[422,423] num[423,424] /[425,426] num[427,428] ][428,429] :[429,430] num[431,432] ,[432,433] [[434,435] num[435,436] /[437,438] num[439,440] ][440,441] :[441,442] num[443,444] }[445,446] )[446,447] .[447,448] name[448,452] ([452,453] )[453,454] )[454,455] ;[455,456] comment[457,504|459,504|457,459]// name[505,512] .[512,513] name[513,516] ([516,517] name[517,518] [[518,519] name[519,522] ][522,523] ,[523,524] ([525,526] class[526,531] {[532,533] }[533,534] )[534,535] .[535,536] name[536,540] )[540,541] ;[541,542] end=543
```

## parses: tree

```
Program[0,543] sourceType="module"
  body[0]: VariableDeclaration[82,93] kind="var"
    declarations: VariableDeclarator[86,92]
      id: Identifier[86,87] name="o"
      init: ObjectExpression[90,92]
  body[1]: ExpressionStatement[94,105]
    expression: AssignmentExpression[94,104] operator="="
      left: MemberExpression[94,100] computed
        object: Identifier[94,95] name="o"
        property: Identifier[96,99] name="NaN"
      right: Literal[103,104] value=1 raw="1"
  body[2]: ExpressionStatement[106,119]
    expression: AssignmentExpression[106,118] operator="="
      left: MemberExpression[106,114] computed
        object: Identifier[106,107] name="o"
        property: BinaryExpression[108,113] operator="/"
          left: Literal[108,109] value=0 raw="0"
          right: Literal[112,113] value=0 raw="0"
      right: Literal[117,118] value=2 raw="2"
  body[3]: ExpressionStatement[120,137]
    expression: AssignmentExpression[120,136] operator="="
      left: MemberExpression[120,132] computed
        object: Identifier[120,121] name="o"
        property: Identifier[122,131] name="undefined"
      right: Literal[135,136] value=3 raw="3"
  body[4]: ExpressionStatement[138,154]
    expression: AssignmentExpression[138,153] operator="="
      left: MemberExpression[138,149] computed
        object: Identifier[138,139] name="o"
        property: Identifier[140,148] name="Infinity"
      right: Literal[152,153] value=4 raw="4"
  body[5]: ExpressionStatement[155,168]
    expression: AssignmentExpression[155,167] operator="="
      left: MemberExpression[155,163] computed
        object: Identifier[155,156] name="o"
        property: BinaryExpression[157,162] operator="/"
          left: Literal[157,158] value=1 raw="1"
          right: Literal[161,162] value=0 raw="0"
      right: Literal[166,167] value=5 raw="5"
  body[6]: ExpressionStatement[169,246]
    expression: CallExpression[169,245]
      callee: MemberExpression[169,180]
        object: Identifier[169,176] name="console"
        property: Identifier[177,180] name="log"
      arguments[0]: MemberExpression[181,187] computed
        object: Identifier[181,182] name="o"
        property: Identifier[183,186] name="NaN"
      arguments[1]: MemberExpression[189,194]
        object: Identifier[189,190] name="o"
        property: Identifier[191,194] name="NaN"
      arguments[2]: MemberExpression[196,208] computed
        object: Identifier[196,197] name="o"
        property: Identifier[198,207] name="undefined"
      arguments[3]: MemberExpression[210,221] computed
        object: Identifier[210,211] name="o"
        property: Identifier[212,220] name="Infinity"
      arguments[4]: CallExpression[223,244]
        callee: MemberExpression[223,242]
          object: CallExpression[223,237]
            callee: MemberExpression[223,234]
              object: Identifier[223,229] name="Object"
              property: Identifier[230,234] name="keys"
            arguments: Identifier[235,236] name="o"
          property: Identifier[238,242] name="join"
  body[7]: FunctionDeclaration[247,373]
    id: Identifier[256,261] name="local"
    body: BlockStatement[264,373]
      body[0]: VariableDeclaration[267,278] kind="var"
        declarations: VariableDeclarator[271,277]
          id: Identifier[271,272] name="p"
          init: ObjectExpression[275,277]
      body[1]: ExpressionStatement[280,293]
        expression: AssignmentExpression[280,292] operator="="
          left: MemberExpression[280,288] computed
            object: Identifier[280,281] name="p"
            property: BinaryExpression[282,287] operator="/"
              left: Literal[282,283] value=0 raw="0"
              right: Literal[286,287] value=0 raw="0"
          right: Literal[291,292] value=1 raw="1"
      body[2]: ExpressionStatement[295,312]
        expression: AssignmentExpression[295,311] operator="="
          left: MemberExpression[295,307] computed
            object: Identifier[295,296] name="p"
            property: Identifier[297,306] name="undefined"
          right: Literal[310,311] value=2 raw="2"
      body[3]: ReturnStatement[314,371]
        argument: CallExpression[321,370]
          callee: MemberExpression[321,368]
            object: ArrayExpression[321,363]
              elements[0]: MemberExpression[322,328] computed
                object: Identifier[322,323] name="p"
                property: Identifier[324,327] name="NaN"
              elements[1]: MemberExpression[330,339] computed
                object: Identifier[330,331] name="p"
                property: UnaryExpression[332,338] prefix operator="void"
                  argument: Literal[337,338] value=0 raw="0"
              elements[2]: CallExpression[341,362]
                callee: MemberExpression[341,360]
                  object: CallExpression[341,355]
                    callee: MemberExpression[341,352]
                      object: Identifier[341,347] name="Object"
                      property: Identifier[348,352] name="keys"
                    arguments: Identifier[353,354] name="p"
                  property: Identifier[356,360] name="join"
            property: Identifier[364,368] name="join"
  body[8]: ExpressionStatement[374,395]
    expression: CallExpression[374,394]
      callee: MemberExpression[374,385]
        object: Identifier[374,381] name="console"
        property: Identifier[382,385] name="log"
      arguments: CallExpression[386,393]
        callee: Identifier[386,391] name="local"
  body[9]: ExpressionStatement[396,456]
    expression: CallExpression[396,455]
      callee: MemberExpression[396,407]
        object: Identifier[396,403] name="console"
        property: Identifier[404,407] name="log"
      arguments: CallExpression[408,454]
        callee: MemberExpression[408,452]
          object: CallExpression[408,447]
            callee: MemberExpression[408,419]
              object: Identifier[408,414] name="Object"
              property: Identifier[415,419] name="keys"
            arguments: ObjectExpression[420,446]
              properties[0]: Property[422,432] computed kind="init"
                key: BinaryExpression[423,428] operator="/"
                  left: Literal[423,424] value=0 raw="0"
                  right: Literal[427,428] value=0 raw="0"
                value: Literal[431,432] value=1 raw="1"
              properties[1]: Property[434,444] computed kind="init"
                key: BinaryExpression[435,440] operator="/"
                  left: Literal[435,436] value=2 raw="2"
                  right: Literal[439,440] value=4 raw="4"
                value: Literal[443,444] value=2 raw="2"
          property: Identifier[448,452] name="join"
  body[10]: ExpressionStatement[505,542]
    expression: CallExpression[505,541]
      callee: MemberExpression[505,516]
        object: Identifier[505,512] name="console"
        property: Identifier[513,516] name="log"
      arguments[0]: MemberExpression[517,523] computed
        object: Identifier[517,518] name="o"
        property: Identifier[519,522] name="NaN"
      arguments[1]: MemberExpression[525,540]
        object: ClassExpression[526,534]
          body: ClassBody[532,534]
        property: Identifier[536,540] name="name"
```

## prints {"mode":"beautify"}: code

```
var o = {};
o[NaN] = 1;
o[0 / 0] = 2;
o[undefined] = 3;
o[Infinity] = 4;
o[1 / 0] = 5;
console.log(o[NaN], o.NaN, o[undefined], o[Infinity], Object.keys(o).join());
function local() {
  var p = {};
  p[0 / 0] = 1;
  p[undefined] = 2;
  return [p[NaN], p[void 0], Object.keys(p).join()].join();
}
console.log(local());
console.log(Object.keys({ [0 / 0]: 1, [2 / 4]: 2 }).join());
console.log(o[NaN], class {}.name);
```

## prints {"mode":"minify"}: code

```
var o={};o[NaN]=1;o[0/0]=2;o[undefined]=3;o[Infinity]=4;o[1/0]=5;console.log(o[NaN],o.NaN,o[undefined],o[Infinity],Object.keys(o).join());function local(){var p={};p[0/0]=1;p[undefined]=2;return[p[NaN],p[void 0],Object.keys(p).join()].join()}console.log(local());console.log(Object.keys({[0/0]:1,[2/4]:2}).join());console.log(o[NaN],class{}.name);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var o={NaN:2,undefined:3,[1/0]:5};console.log(o.NaN,o.NaN,o[void 0],o[1/0],Object.keys(o).join()),console.log(function(){var p={NaN:1,undefined:2};return[p.NaN,p[void 0],Object.keys(p).join()].join()}()),console.log("NaN,0.5"),console.log(o.NaN,class{}.name);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var o={};o.NaN=1,o.NaN=2,o[void 0]=3,o[1/0]=4,o[1/0]=5,console.log(o.NaN,o.NaN,o[void 0],o[1/0],Object.keys(o).join());function local(){var p={NaN:1,undefined:2};return[p.NaN,p[void 0],Object.keys(p).join()].join()}console.log(local()),console.log("NaN,0.5"),console.log(o.NaN,class{}.name);
```

## prints {"mode":"copy"}: code

```
// `o[NaN]`, `o[0/0]`, `o[undefined]` and `o[Infinity]` join the literal by name.
var o = {};
o[NaN] = 1;
o[0 / 0] = 2;
o[undefined] = 3;
o[Infinity] = 4;
o[1 / 0] = 5;
console.log(o[NaN], o.NaN, o[undefined], o[Infinity], Object.keys(o).join());
function local() {
	var p = {};
	p[0 / 0] = 1;
	p[undefined] = 2;
	return [p[NaN], p[void 0], Object.keys(p).join()].join();
}
console.log(local());
console.log(Object.keys({ [0 / 0]: 1, [2 / 4]: 2 }).join());
// An anonymous class expression binds no name.
console.log(o[NaN], (class {}).name);

```
