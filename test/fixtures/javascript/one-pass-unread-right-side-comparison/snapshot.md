## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,18] )[18,19] {[20,21] name[23,24] &&[25,27] name[28,29] .[29,30] in[30,32] ==/!=/===/!==[33,35] num[36,37] ;[37,38] name[40,41] ||[42,44] name[45,46] .[46,47] name[47,50] ==/!=/===/!==[51,54] num[55,56] ;[56,57] name[59,60] ??[61,63] name[64,65] .[65,66] name[66,71] ==/!=/===/!==[72,74] num[75,76] ;[76,77] name[79,80] &&[81,83] !/~[84,85] name[85,86] .[86,87] name[87,91] ;[91,92] return[94,100] typeof[101,107] void[108,112] ([113,114] name[114,115] &&[116,118] name[119,120] .[120,121] in[121,123] ==/!=/===/!==[124,126] num[127,128] ,[128,129] num[130,131] )[131,132] ;[132,133] }[134,135] function[136,144] name[145,153] ([153,154] name[154,155] ,[155,156] name[157,158] )[158,159] {[160,161] name[163,164] ?[165,166] name[167,168] .[168,169] name[169,170] ==/!=/===/!==[171,173] num[174,175] :[176,177] name[178,185] .[185,186] name[186,189] ([189,190] string[190,194|191,193]="no" )[194,195] ;[195,196] name[198,199] ?[200,201] name[202,209] .[209,210] name[210,213] ([213,214] string[214,219|215,218]="yes" )[219,220] :[221,222] typeof[223,229] name[230,231] .[231,232] name[232,233] ;[233,234] }[235,236] function[237,245] name[246,250] ([250,251] name[251,252] ,[252,253] name[254,255] ,[255,256] name[257,258] )[258,259] {[260,261] name[263,264] &&[265,267] name[268,269] ==/!=/===/!==[270,273] name[274,275] ;[275,276] !/~[278,279] name[279,280] .[280,281] in[281,283] &&[284,286] name[287,294] .[294,295] name[295,298] ([298,299] string[299,305|300,304]="left" )[305,306] ;[306,307] }[308,309] name[310,317] .[317,318] name[318,321] ([321,322] name[322,329] ([329,330] {[330,331] in[332,334] :[334,335] num[336,337] }[338,339] )[339,340] ,[340,341] name[342,349] ([349,350] num[350,351] )[351,352] )[352,353] ;[353,354] name[355,363] ([363,364] true[364,368] ,[368,369] {[370,371] name[372,373] :[373,374] num[375,376] }[377,378] )[378,379] ;[379,380] name[381,389] ([389,390] false[390,395] ,[395,396] {[397,398] name[399,400] :[400,401] num[402,403] }[404,405] )[405,406] ;[406,407] name[408,412] ([412,413] {[413,414] in[415,417] :[417,418] num[419,420] }[421,422] ,[422,423] num[424,425] ,[425,426] num[427,428] )[428,429] ;[429,430] end=431
```

## parses: tree

```
Program[0,431] sourceType="module"
  body[0]: FunctionDeclaration[0,135]
    id: Identifier[9,16] name="logical"
    params: Identifier[17,18] name="a"
    body: BlockStatement[20,135]
      body[0]: ExpressionStatement[23,38]
        expression: LogicalExpression[23,37] operator="&&"
          left: Identifier[23,24] name="a"
          right: BinaryExpression[28,37] operator="=="
            left: MemberExpression[28,32]
              object: Identifier[28,29] name="a"
              property: Identifier[30,32] name="in"
            right: Literal[36,37] value=1 raw="1"
      body[1]: ExpressionStatement[40,57]
        expression: LogicalExpression[40,56] operator="||"
          left: Identifier[40,41] name="a"
          right: BinaryExpression[45,56] operator="==="
            left: MemberExpression[45,50]
              object: Identifier[45,46] name="a"
              property: Identifier[47,50] name="out"
            right: Literal[55,56] value=2 raw="2"
      body[2]: ExpressionStatement[59,77]
        expression: LogicalExpression[59,76] operator="??"
          left: Identifier[59,60] name="a"
          right: BinaryExpression[64,76] operator="!="
            left: MemberExpression[64,71]
              object: Identifier[64,65] name="a"
              property: Identifier[66,71] name="value"
            right: Literal[75,76] value=3 raw="3"
      body[3]: ExpressionStatement[79,92]
        expression: LogicalExpression[79,91] operator="&&"
          left: Identifier[79,80] name="a"
          right: UnaryExpression[84,91] prefix operator="!"
            argument: MemberExpression[85,91]
              object: Identifier[85,86] name="a"
              property: Identifier[87,91] name="flag"
      body[4]: ReturnStatement[94,133]
        argument: UnaryExpression[101,132] prefix operator="typeof"
          argument: UnaryExpression[108,132] prefix operator="void"
            argument: SequenceExpression[114,131]
              expressions[0]: LogicalExpression[114,128] operator="&&"
                left: Identifier[114,115] name="a"
                right: BinaryExpression[119,128] operator="=="
                  left: MemberExpression[119,123]
                    object: Identifier[119,120] name="a"
                    property: Identifier[121,123] name="in"
                  right: Literal[127,128] value=1 raw="1"
              expressions[1]: Literal[130,131] value=0 raw="0"
  body[1]: FunctionDeclaration[136,236]
    id: Identifier[145,153] name="branches"
    params[0]: Identifier[154,155] name="a"
    params[1]: Identifier[157,158] name="b"
    body: BlockStatement[160,236]
      body[0]: ExpressionStatement[163,196]
        expression: ConditionalExpression[163,195]
          test: Identifier[163,164] name="a"
          consequent: BinaryExpression[167,175] operator="=="
            left: MemberExpression[167,170]
              object: Identifier[167,168] name="b"
              property: Identifier[169,170] name="c"
            right: Literal[174,175] value=1 raw="1"
          alternate: CallExpression[178,195]
            callee: MemberExpression[178,189]
              object: Identifier[178,185] name="console"
              property: Identifier[186,189] name="log"
            arguments: Literal[190,194] value="no" raw="\"no\""
      body[1]: ExpressionStatement[198,234]
        expression: ConditionalExpression[198,233]
          test: Identifier[198,199] name="a"
          consequent: CallExpression[202,220]
            callee: MemberExpression[202,213]
              object: Identifier[202,209] name="console"
              property: Identifier[210,213] name="log"
            arguments: Literal[214,219] value="yes" raw="\"yes\""
          alternate: UnaryExpression[223,233] prefix operator="typeof"
            argument: MemberExpression[230,233]
              object: Identifier[230,231] name="b"
              property: Identifier[232,233] name="d"
  body[2]: FunctionDeclaration[237,309]
    id: Identifier[246,250] name="kept"
    params[0]: Identifier[251,252] name="a"
    params[1]: Identifier[254,255] name="b"
    params[2]: Identifier[257,258] name="c"
    body: BlockStatement[260,309]
      body[0]: ExpressionStatement[263,276]
        expression: LogicalExpression[263,275] operator="&&"
          left: Identifier[263,264] name="a"
          right: BinaryExpression[268,275] operator="==="
            left: Identifier[268,269] name="b"
            right: Identifier[274,275] name="c"
      body[1]: ExpressionStatement[278,307]
        expression: LogicalExpression[278,306] operator="&&"
          left: UnaryExpression[278,283] prefix operator="!"
            argument: MemberExpression[279,283]
              object: Identifier[279,280] name="a"
              property: Identifier[281,283] name="in"
          right: CallExpression[287,306]
            callee: MemberExpression[287,298]
              object: Identifier[287,294] name="console"
              property: Identifier[295,298] name="log"
            arguments: Literal[299,305] value="left" raw="\"left\""
  body[3]: ExpressionStatement[310,354]
    expression: CallExpression[310,353]
      callee: MemberExpression[310,321]
        object: Identifier[310,317] name="console"
        property: Identifier[318,321] name="log"
      arguments[0]: CallExpression[322,340]
        callee: Identifier[322,329] name="logical"
        arguments: ObjectExpression[330,339]
          properties: Property[332,337] kind="init"
            key: Identifier[332,334] name="in"
            value: Literal[336,337] value=1 raw="1"
      arguments[1]: CallExpression[342,352]
        callee: Identifier[342,349] name="logical"
        arguments: Literal[350,351] value=0 raw="0"
  body[4]: ExpressionStatement[355,380]
    expression: CallExpression[355,379]
      callee: Identifier[355,363] name="branches"
      arguments[0]: Literal[364,368] value=true raw="true"
      arguments[1]: ObjectExpression[370,378]
        properties: Property[372,376] kind="init"
          key: Identifier[372,373] name="c"
          value: Literal[375,376] value=1 raw="1"
  body[5]: ExpressionStatement[381,407]
    expression: CallExpression[381,406]
      callee: Identifier[381,389] name="branches"
      arguments[0]: Literal[390,395] value=false raw="false"
      arguments[1]: ObjectExpression[397,405]
        properties: Property[399,403] kind="init"
          key: Identifier[399,400] name="d"
          value: Literal[402,403] value=2 raw="2"
  body[6]: ExpressionStatement[408,430]
    expression: CallExpression[408,429]
      callee: Identifier[408,412] name="kept"
      arguments[0]: ObjectExpression[413,422]
        properties: Property[415,420] kind="init"
          key: Identifier[415,417] name="in"
          value: Literal[419,420] value=0 raw="0"
      arguments[1]: Literal[424,425] value=1 raw="1"
      arguments[2]: Literal[427,428] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function logical(a) {
  a && a.in == 1;
  a || a.out === 2;
  a ?? a.value != 3;
  a && !a.flag;
  return typeof void (a && a.in == 1, 0);
}
function branches(a, b) {
  a ? b.c == 1 : console.log("no");
  a ? console.log("yes") : typeof b.d;
}
function kept(a, b, c) {
  a && b === c;
  !a.in && console.log("left");
}
console.log(logical({ in: 1 }), logical(0));
branches(true, { c: 1 });
branches(false, { d: 2 });
kept({ in: 0 }, 1, 2);
```

## prints {"mode":"minify"}: code

```
function logical(a){a&&a.in==1;a||a.out===2;a??a.value!=3;a&&!a.flag;return typeof void(a&&a.in==1,0)}function branches(a,b){a?b.c==1:console.log("no");a?console.log("yes"):typeof b.d}function kept(a,b,c){a&&b===c;!a.in&&console.log("left")}console.log(logical({in:1}),logical(0));branches(true,{c:1});branches(false,{d:2});kept({in:0},1,2);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function logical(a){return a&&a.in==1,a||a.out,a??a.value!=3,a&&a.flag,typeof void(a&&a.in==1)}function branches(a,b){a?b.c==1:console.log("no"),a?console.log("yes"):b.d}function kept(a,b,c){a.in||console.log("left")}console.log(logical({in:1}),logical(0)),branches(!0,{c:1}),branches(!1,{d:2}),kept({in:0},1,2);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function logical(e){return e&&e.in==1,e||e.out,e??e.value!=3,e&&e.flag,typeof void(e&&e.in==1)}function branches(e,o){e?o.c==1:console.log("no"),e?console.log("yes"):o.d}function kept(e,o,n){e.in||console.log("left")}console.log(logical({in:1}),logical(0)),branches(!0,{c:1}),branches(!1,{d:2}),kept({in:0},1,2);
```

## prints {"mode":"copy"}: code

```
function logical(a) {
	a && a.in == 1;
	a || a.out === 2;
	a ?? a.value != 3;
	a && !a.flag;
	return typeof void (a && a.in == 1, 0);
}
function branches(a, b) {
	a ? b.c == 1 : console.log("no");
	a ? console.log("yes") : typeof b.d;
}
function kept(a, b, c) {
	a && b === c;
	!a.in && console.log("left");
}
console.log(logical({ in: 1 }), logical(0));
branches(true, { c: 1 });
branches(false, { d: 2 });
kept({ in: 0 }, 1, 2);

```
