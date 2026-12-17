## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,30] )[30,31] {[32,33] name[35,38] .[38,39] name[39,43] ([43,44] string[44,47|45,46]="x" +/-[48,49] name[50,55] )[55,56] ;[56,57] }[58,59] function[60,68] name[69,70] ([70,71] name[71,76] )[76,77] {[78,79] name[81,84] .[84,85] name[85,89] ([89,90] name[90,95] )[95,96] ;[96,97] return[99,105] name[106,111] ;[111,112] }[113,114] function[115,123] name[124,127] ([127,128] name[128,129] )[129,130] {[131,132] name[134,137] .[137,138] name[138,142] ([142,143] string[143,148|144,147]="run" )[148,149] ;[149,150] if[152,154] ([155,156] name[156,157] ([157,158] name[158,159] &[160,161] num[162,163] )[163,164] )[164,165] name[166,167] ([167,168] num[168,169] )[169,170] ;[170,171] else[173,177] if[178,180] ([181,182] name[182,183] ([183,184] name[184,185] &[186,187] num[188,189] )[189,190] )[190,191] name[192,193] ([193,194] num[194,195] )[195,196] ;[196,197] name[199,202] .[202,203] name[203,207] ([207,208] string[208,213|209,212]="two" )[213,214] ;[214,215] if[217,219] ([220,221] name[221,222] ([222,223] name[223,224] &[225,226] num[227,228] )[228,229] )[229,230] name[231,232] ([232,233] num[233,234] )[234,235] ;[235,236] else[238,242] if[243,245] ([246,247] name[247,248] ([248,249] name[249,250] &[251,252] num[253,254] )[254,255] )[255,256] name[257,258] ([258,259] num[259,260] )[260,261] ;[261,262] else[264,268] if[269,271] ([272,273] name[273,274] ([274,275] name[275,276] &[277,278] num[279,280] )[280,281] )[281,282] name[283,284] ([284,285] num[285,286] )[286,287] ;[287,288] name[290,293] .[293,294] name[294,298] ([298,299] string[299,306|300,305]="three" )[306,307] ;[307,308] if[310,312] ([313,314] name[314,315] ([315,316] name[316,317] &[318,319] num[320,321] )[321,322] )[322,323] name[324,325] ([325,326] num[326,327] )[327,328] ;[328,329] else[331,335] if[336,338] ([339,340] name[340,341] ([341,342] name[342,343] &[344,345] num[346,347] )[347,348] ||[349,351] name[352,353] ([353,354] name[354,355] &[356,357] num[358,359] )[359,360] )[360,361] name[362,363] ([363,364] num[364,365] )[365,366] ;[366,367] name[369,372] .[372,373] name[373,377] ([377,378] string[378,382|379,381]="or" )[382,383] ;[383,384] if[386,388] ([389,390] name[390,391] ([391,392] name[392,393] &[394,395] num[396,397] )[397,398] )[398,399] name[400,401] ([401,402] string[402,409|403,408]="other" )[409,410] ;[410,411] else[413,417] if[418,420] ([421,422] name[422,423] ([423,424] name[424,425] &[426,427] num[428,429] )[429,430] )[430,431] name[432,433] ([433,434] num[434,435] )[435,436] ;[436,437] else[439,443] if[444,446] ([447,448] name[448,449] ([449,450] name[450,451] &[452,453] num[454,455] )[455,456] )[456,457] name[458,459] ([459,460] num[460,461] )[461,462] ;[462,463] name[465,468] .[468,469] name[469,473] ([473,474] string[474,480|475,479]="tail" )[480,481] ;[481,482] }[483,484] for[485,488] ([489,490] var[490,493] name[494,495] =[496,497] num[498,499] ;[499,500] name[501,502] </>/<=/>=[503,504] num[505,506] ;[506,507] name[508,509] ++/--[509,511] )[511,512] name[513,516] ([516,517] name[517,518] )[518,519] ;[519,520] name[521,528] .[528,529] name[529,532] ([532,533] name[533,536] .[536,537] name[537,541] ([541,542] )[542,543] )[543,544] ;[544,545] end=546
```

## parses: tree

```
Program[0,546] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,59]
    id: Identifier[23,24] name="x"
    params: Identifier[25,30] name="value"
    body: BlockStatement[32,59]
      body: ExpressionStatement[35,57]
        expression: CallExpression[35,56]
          callee: MemberExpression[35,43]
            object: Identifier[35,38] name="log"
            property: Identifier[39,43] name="push"
          arguments: BinaryExpression[44,55] operator="+"
            left: Literal[44,47] value="x" raw="\"x\""
            right: Identifier[50,55] name="value"
  body[2]: FunctionDeclaration[60,114]
    id: Identifier[69,70] name="t"
    params: Identifier[71,76] name="value"
    body: BlockStatement[78,114]
      body[0]: ExpressionStatement[81,97]
        expression: CallExpression[81,96]
          callee: MemberExpression[81,89]
            object: Identifier[81,84] name="log"
            property: Identifier[85,89] name="push"
          arguments: Identifier[90,95] name="value"
      body[1]: ReturnStatement[99,112]
        argument: Identifier[106,111] name="value"
  body[3]: FunctionDeclaration[115,484]
    id: Identifier[124,127] name="run"
    params: Identifier[128,129] name="i"
    body: BlockStatement[131,484]
      body[0]: ExpressionStatement[134,150]
        expression: CallExpression[134,149]
          callee: MemberExpression[134,142]
            object: Identifier[134,137] name="log"
            property: Identifier[138,142] name="push"
          arguments: Literal[143,148] value="run" raw="\"run\""
      body[1]: IfStatement[152,197]
        test: CallExpression[156,164]
          callee: Identifier[156,157] name="t"
          arguments: BinaryExpression[158,163] operator="&"
            left: Identifier[158,159] name="i"
            right: Literal[162,163] value=1 raw="1"
        consequent: ExpressionStatement[166,171]
          expression: CallExpression[166,170]
            callee: Identifier[166,167] name="x"
            arguments: Literal[168,169] value=1 raw="1"
        alternate: IfStatement[178,197]
          test: CallExpression[182,190]
            callee: Identifier[182,183] name="t"
            arguments: BinaryExpression[184,189] operator="&"
              left: Identifier[184,185] name="i"
              right: Literal[188,189] value=2 raw="2"
          consequent: ExpressionStatement[192,197]
            expression: CallExpression[192,196]
              callee: Identifier[192,193] name="x"
              arguments: Literal[194,195] value=1 raw="1"
      body[2]: ExpressionStatement[199,215]
        expression: CallExpression[199,214]
          callee: MemberExpression[199,207]
            object: Identifier[199,202] name="log"
            property: Identifier[203,207] name="push"
          arguments: Literal[208,213] value="two" raw="\"two\""
      body[3]: IfStatement[217,288]
        test: CallExpression[221,229]
          callee: Identifier[221,222] name="t"
          arguments: BinaryExpression[223,228] operator="&"
            left: Identifier[223,224] name="i"
            right: Literal[227,228] value=1 raw="1"
        consequent: ExpressionStatement[231,236]
          expression: CallExpression[231,235]
            callee: Identifier[231,232] name="x"
            arguments: Literal[233,234] value=2 raw="2"
        alternate: IfStatement[243,288]
          test: CallExpression[247,255]
            callee: Identifier[247,248] name="t"
            arguments: BinaryExpression[249,254] operator="&"
              left: Identifier[249,250] name="i"
              right: Literal[253,254] value=2 raw="2"
          consequent: ExpressionStatement[257,262]
            expression: CallExpression[257,261]
              callee: Identifier[257,258] name="x"
              arguments: Literal[259,260] value=2 raw="2"
          alternate: IfStatement[269,288]
            test: CallExpression[273,281]
              callee: Identifier[273,274] name="t"
              arguments: BinaryExpression[275,280] operator="&"
                left: Identifier[275,276] name="i"
                right: Literal[279,280] value=4 raw="4"
            consequent: ExpressionStatement[283,288]
              expression: CallExpression[283,287]
                callee: Identifier[283,284] name="x"
                arguments: Literal[285,286] value=2 raw="2"
      body[4]: ExpressionStatement[290,308]
        expression: CallExpression[290,307]
          callee: MemberExpression[290,298]
            object: Identifier[290,293] name="log"
            property: Identifier[294,298] name="push"
          arguments: Literal[299,306] value="three" raw="\"three\""
      body[5]: IfStatement[310,367]
        test: CallExpression[314,322]
          callee: Identifier[314,315] name="t"
          arguments: BinaryExpression[316,321] operator="&"
            left: Identifier[316,317] name="i"
            right: Literal[320,321] value=1 raw="1"
        consequent: ExpressionStatement[324,329]
          expression: CallExpression[324,328]
            callee: Identifier[324,325] name="x"
            arguments: Literal[326,327] value=3 raw="3"
        alternate: IfStatement[336,367]
          test: LogicalExpression[340,360] operator="||"
            left: CallExpression[340,348]
              callee: Identifier[340,341] name="t"
              arguments: BinaryExpression[342,347] operator="&"
                left: Identifier[342,343] name="i"
                right: Literal[346,347] value=2 raw="2"
            right: CallExpression[352,360]
              callee: Identifier[352,353] name="t"
              arguments: BinaryExpression[354,359] operator="&"
                left: Identifier[354,355] name="i"
                right: Literal[358,359] value=4 raw="4"
          consequent: ExpressionStatement[362,367]
            expression: CallExpression[362,366]
              callee: Identifier[362,363] name="x"
              arguments: Literal[364,365] value=3 raw="3"
      body[6]: ExpressionStatement[369,384]
        expression: CallExpression[369,383]
          callee: MemberExpression[369,377]
            object: Identifier[369,372] name="log"
            property: Identifier[373,377] name="push"
          arguments: Literal[378,382] value="or" raw="\"or\""
      body[7]: IfStatement[386,463]
        test: CallExpression[390,398]
          callee: Identifier[390,391] name="t"
          arguments: BinaryExpression[392,397] operator="&"
            left: Identifier[392,393] name="i"
            right: Literal[396,397] value=1 raw="1"
        consequent: ExpressionStatement[400,411]
          expression: CallExpression[400,410]
            callee: Identifier[400,401] name="x"
            arguments: Literal[402,409] value="other" raw="\"other\""
        alternate: IfStatement[418,463]
          test: CallExpression[422,430]
            callee: Identifier[422,423] name="t"
            arguments: BinaryExpression[424,429] operator="&"
              left: Identifier[424,425] name="i"
              right: Literal[428,429] value=2 raw="2"
          consequent: ExpressionStatement[432,437]
            expression: CallExpression[432,436]
              callee: Identifier[432,433] name="x"
              arguments: Literal[434,435] value=4 raw="4"
          alternate: IfStatement[444,463]
            test: CallExpression[448,456]
              callee: Identifier[448,449] name="t"
              arguments: BinaryExpression[450,455] operator="&"
                left: Identifier[450,451] name="i"
                right: Literal[454,455] value=4 raw="4"
            consequent: ExpressionStatement[458,463]
              expression: CallExpression[458,462]
                callee: Identifier[458,459] name="x"
                arguments: Literal[460,461] value=4 raw="4"
      body[8]: ExpressionStatement[465,482]
        expression: CallExpression[465,481]
          callee: MemberExpression[465,473]
            object: Identifier[465,468] name="log"
            property: Identifier[469,473] name="push"
          arguments: Literal[474,480] value="tail" raw="\"tail\""
  body[4]: ForStatement[485,520]
    init: VariableDeclaration[490,499] kind="var"
      declarations: VariableDeclarator[494,499]
        id: Identifier[494,495] name="i"
        init: Literal[498,499] value=0 raw="0"
    test: BinaryExpression[501,506] operator="<"
      left: Identifier[501,502] name="i"
      right: Literal[505,506] value=8 raw="8"
    update: UpdateExpression[508,511] operator="++"
      argument: Identifier[508,509] name="i"
    body: ExpressionStatement[513,520]
      expression: CallExpression[513,519]
        callee: Identifier[513,516] name="run"
        arguments: Identifier[517,518] name="i"
  body[5]: ExpressionStatement[521,545]
    expression: CallExpression[521,544]
      callee: MemberExpression[521,532]
        object: Identifier[521,528] name="console"
        property: Identifier[529,532] name="log"
      arguments: CallExpression[533,543]
        callee: MemberExpression[533,541]
          object: Identifier[533,536] name="log"
          property: Identifier[537,541] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function x(value) {
  log.push("x" + value);
}
function t(value) {
  log.push(value);
  return value;
}
function run(i) {
  log.push("run");
  if (t(i & 1)) x(1); else if (t(i & 2)) x(1);
  log.push("two");
  if (t(i & 1)) x(2); else if (t(i & 2)) x(2); else if (t(i & 4)) x(2);
  log.push("three");
  if (t(i & 1)) x(3); else if (t(i & 2) || t(i & 4)) x(3);
  log.push("or");
  if (t(i & 1)) x("other"); else if (t(i & 2)) x(4); else if (t(i & 4)) x(4);
  log.push("tail");
}
for (var i = 0; i < 8; i++) run(i);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function x(value){log.push("x"+value)}function t(value){log.push(value);return value}function run(i){log.push("run");if(t(i&1))x(1);else if(t(i&2))x(1);log.push("two");if(t(i&1))x(2);else if(t(i&2))x(2);else if(t(i&4))x(2);log.push("three");if(t(i&1))x(3);else if(t(i&2)||t(i&4))x(3);log.push("or");if(t(i&1))x("other");else if(t(i&2))x(4);else if(t(i&4))x(4);log.push("tail")}for(var i=0;i<8;i++)run(i);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function x(value){log.push("x"+value)}function t(value){return log.push(value),value}function run(i){log.push("run"),(t(i&1)||t(i&2))&&x(1),log.push("two"),(t(i&1)||t(i&2)||t(i&4))&&x(2),log.push("three"),(t(i&1)||t(i&2)||t(i&4))&&x(3),log.push("or"),t(i&1)?x("other"):(t(i&2)||t(i&4))&&x(4),log.push("tail")}for(var i=0;i<8;i++)run(i);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function x(i){log.push("x"+i)}function t(i){return log.push(i),i}function run(i){log.push("run"),(t(i&1)||t(i&2))&&x(1),log.push("two"),(t(i&1)||t(i&2)||t(i&4))&&x(2),log.push("three"),(t(i&1)||t(i&2)||t(i&4))&&x(3),log.push("or"),t(i&1)?x("other"):(t(i&2)||t(i&4))&&x(4),log.push("tail")}for(var i=0;i<8;i++)run(i);console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function x(value){log.push("x"+value)}function t(value){return log.push(value),value}function run(i){log.push("run"),(t(i&1)||t(i&2))&&x(1),log.push("two"),(t(i&1)||t(i&2)||t(i&4))&&x(2),log.push("three"),(t(i&1)||t(i&2)||t(i&4))&&x(3),log.push("or"),t(i&1)?x("other"):(t(i&2)||t(i&4))&&x(4),log.push("tail")}for(var i=0;i<8;i++)run(i);console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
var i=[];function l(l){i.push("x"+l)}function e(l){return i.push(l),l}function o(o){i.push("run"),(e(o&1)||e(o&2))&&l(1),i.push("two"),(e(o&1)||e(o&2)||e(o&4))&&l(2),i.push("three"),(e(o&1)||e(o&2)||e(o&4))&&l(3),i.push("or"),e(o&1)?l("other"):(e(o&2)||e(o&4))&&l(4),i.push("tail")}for(var t=0;t<8;t++)o(t);console.log(i.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function x(value) {
	log.push("x" + value);
}
function t(value) {
	log.push(value);
	return value;
}
function run(i) {
	log.push("run");
	if (t(i & 1)) x(1);
	else if (t(i & 2)) x(1);
	log.push("two");
	if (t(i & 1)) x(2);
	else if (t(i & 2)) x(2);
	else if (t(i & 4)) x(2);
	log.push("three");
	if (t(i & 1)) x(3);
	else if (t(i & 2) || t(i & 4)) x(3);
	log.push("or");
	if (t(i & 1)) x("other");
	else if (t(i & 2)) x(4);
	else if (t(i & 4)) x(4);
	log.push("tail");
}
for (var i = 0; i < 8; i++) run(i);
console.log(log.join());

```
