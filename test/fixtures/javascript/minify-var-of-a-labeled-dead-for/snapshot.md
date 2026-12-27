## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] var[14,17] name[18,23] =[24,25] num[26,27] ;[27,28] function[29,37] name[38,44] ([44,45] )[45,46] {[47,48] name[50,55] :[55,56] for[57,60] ([61,62] var[62,65] name[66,67] =[68,69] num[70,71] ;[71,72] num[73,74] ;[74,75] num[76,77] )[77,78] var[79,82] name[83,88] =[89,90] num[91,92] ;[92,93] name[95,100] ++/--[100,102] ;[102,103] return[105,111] name[112,117] ;[117,118] }[119,120] function[121,129] name[130,136] ([136,137] )[137,138] {[139,140] name[142,147] :[147,148] for[149,152] ([153,154] var[154,157] name[158,159] =[160,161] num[162,163] ;[163,164] num[165,166] ;[166,167] num[168,169] )[169,170] var[171,174] name[175,181] =[182,183] num[184,185] ;[185,186] name[188,194] _=[195,197] num[198,199] ;[199,200] return[202,208] name[209,215] ;[215,216] }[217,218] function[219,227] name[228,234] ([234,235] )[235,236] {[237,238] name[240,245] :[245,246] name[247,253] :[253,254] for[255,258] ([259,260] var[260,263] name[264,265] =[266,267] num[268,269] ;[269,270] num[271,272] ;[272,273] num[274,275] )[275,276] var[277,280] name[281,287] =[288,289] num[290,291] ;[291,292] name[294,300] _=[301,303] num[304,305] ;[305,306] return[308,314] name[315,321] ;[321,322] }[323,324] function[325,333] name[334,341] ([341,342] )[342,343] {[344,345] name[347,352] :[352,353] for[354,357] ([358,359] var[359,362] name[363,368] =[369,370] name[371,375] ([375,376] )[376,377] ;[377,378] num[379,380] ;[380,381] num[382,383] )[383,384] var[385,388] name[389,394] =[395,396] num[397,398] ;[398,399] return[401,407] [[408,409] name[409,414] ,[414,415] name[416,421] ][421,422] ;[422,423] }[424,425] function[426,434] name[435,439] ([439,440] )[440,441] {[442,443] return[445,451] num[452,453] ;[453,454] }[455,456] name[457,460] .[460,461] name[461,465] ([465,466] name[466,472] ([472,473] )[473,474] ,[474,475] name[476,481] ,[481,482] name[483,489] ([489,490] )[490,491] ,[491,492] name[493,499] ([499,500] )[500,501] ,[501,502] name[503,510] ([510,511] )[511,512] .[512,513] name[513,517] ([517,518] string[518,521|519,520]="/" )[521,522] )[522,523] ;[523,524] name[525,532] .[532,533] name[533,536] ([536,537] name[537,540] .[540,541] name[541,545] ([545,546] string[546,549|547,548]="," )[549,550] )[550,551] ;[551,552] end=553
```

## parses: tree

```
Program[0,553] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: VariableDeclaration[14,28] kind="var"
    declarations: VariableDeclarator[18,27]
      id: Identifier[18,23] name="outer"
      init: Literal[26,27] value=1 raw="1"
  body[2]: FunctionDeclaration[29,120]
    id: Identifier[38,44] name="shadow"
    body: BlockStatement[47,120]
      body[0]: LabeledStatement[50,93]
        label: Identifier[50,55] name="label"
        body: ForStatement[57,93]
          init: VariableDeclaration[62,71] kind="var"
            declarations: VariableDeclarator[66,71]
              id: Identifier[66,67] name="i"
              init: Literal[70,71] value=5 raw="5"
          test: Literal[73,74] value=0 raw="0"
          update: Literal[76,77] value=0 raw="0"
          body: VariableDeclaration[79,93] kind="var"
            declarations: VariableDeclarator[83,92]
              id: Identifier[83,88] name="outer"
              init: Literal[91,92] value=2 raw="2"
      body[1]: ExpressionStatement[95,103]
        expression: UpdateExpression[95,102] operator="++"
          argument: Identifier[95,100] name="outer"
      body[2]: ReturnStatement[105,118]
        argument: Identifier[112,117] name="outer"
  body[3]: FunctionDeclaration[121,218]
    id: Identifier[130,136] name="masked"
    body: BlockStatement[139,218]
      body[0]: LabeledStatement[142,186]
        label: Identifier[142,147] name="label"
        body: ForStatement[149,186]
          init: VariableDeclaration[154,163] kind="var"
            declarations: VariableDeclarator[158,163]
              id: Identifier[158,159] name="j"
              init: Literal[162,163] value=5 raw="5"
          test: Literal[165,166] value=0 raw="0"
          update: Literal[168,169] value=0 raw="0"
          body: VariableDeclaration[171,186] kind="var"
            declarations: VariableDeclarator[175,185]
              id: Identifier[175,181] name="masked"
              init: Literal[184,185] value=2 raw="2"
      body[1]: ExpressionStatement[188,200]
        expression: AssignmentExpression[188,199] operator="&="
          left: Identifier[188,194] name="masked"
          right: Literal[198,199] value=0 raw="0"
      body[2]: ReturnStatement[202,216]
        argument: Identifier[209,215] name="masked"
  body[4]: FunctionDeclaration[219,324]
    id: Identifier[228,234] name="nested"
    body: BlockStatement[237,324]
      body[0]: LabeledStatement[240,292]
        label: Identifier[240,245] name="first"
        body: LabeledStatement[247,292]
          label: Identifier[247,253] name="second"
          body: ForStatement[255,292]
            init: VariableDeclaration[260,269] kind="var"
              declarations: VariableDeclarator[264,269]
                id: Identifier[264,265] name="k"
                init: Literal[268,269] value=5 raw="5"
            test: Literal[271,272] value=0 raw="0"
            update: Literal[274,275] value=0 raw="0"
            body: VariableDeclaration[277,292] kind="var"
              declarations: VariableDeclarator[281,291]
                id: Identifier[281,287] name="nested"
                init: Literal[290,291] value=2 raw="2"
      body[1]: ExpressionStatement[294,306]
        expression: AssignmentExpression[294,305] operator="|="
          left: Identifier[294,300] name="nested"
          right: Literal[304,305] value=1 raw="1"
      body[2]: ReturnStatement[308,322]
        argument: Identifier[315,321] name="nested"
  body[5]: FunctionDeclaration[325,425]
    id: Identifier[334,341] name="started"
    body: BlockStatement[344,425]
      body[0]: LabeledStatement[347,399]
        label: Identifier[347,352] name="label"
        body: ForStatement[354,399]
          init: VariableDeclaration[359,377] kind="var"
            declarations: VariableDeclarator[363,377]
              id: Identifier[363,368] name="start"
              init: CallExpression[371,377]
                callee: Identifier[371,375] name="next"
          test: Literal[379,380] value=0 raw="0"
          update: Literal[382,383] value=0 raw="0"
          body: VariableDeclaration[385,399] kind="var"
            declarations: VariableDeclarator[389,398]
              id: Identifier[389,394] name="later"
              init: Literal[397,398] value=2 raw="2"
      body[1]: ReturnStatement[401,423]
        argument: ArrayExpression[408,422]
          elements[0]: Identifier[409,414] name="start"
          elements[1]: Identifier[416,421] name="later"
  body[6]: FunctionDeclaration[426,456]
    id: Identifier[435,439] name="next"
    body: BlockStatement[442,456]
      body: ReturnStatement[445,454]
        argument: Literal[452,453] value=7 raw="7"
  body[7]: ExpressionStatement[457,524]
    expression: CallExpression[457,523]
      callee: MemberExpression[457,465]
        object: Identifier[457,460] name="log"
        property: Identifier[461,465] name="push"
      arguments[0]: CallExpression[466,474]
        callee: Identifier[466,472] name="shadow"
      arguments[1]: Identifier[476,481] name="outer"
      arguments[2]: CallExpression[483,491]
        callee: Identifier[483,489] name="masked"
      arguments[3]: CallExpression[493,501]
        callee: Identifier[493,499] name="nested"
      arguments[4]: CallExpression[503,522]
        callee: MemberExpression[503,517]
          object: CallExpression[503,512]
            callee: Identifier[503,510] name="started"
          property: Identifier[513,517] name="join"
        arguments: Literal[518,521] value="/" raw="\"/\""
  body[8]: ExpressionStatement[525,552]
    expression: CallExpression[525,551]
      callee: MemberExpression[525,536]
        object: Identifier[525,532] name="console"
        property: Identifier[533,536] name="log"
      arguments: CallExpression[537,550]
        callee: MemberExpression[537,545]
          object: Identifier[537,540] name="log"
          property: Identifier[541,545] name="join"
        arguments: Literal[546,549] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
var log = [];
var outer = 1;
function shadow() {
  label: for (var i = 5; 0; 0) var outer = 2;
  outer++;
  return outer;
}
function masked() {
  label: for (var j = 5; 0; 0) var masked = 2;
  masked &= 0;
  return masked;
}
function nested() {
  first: second: for (var k = 5; 0; 0) var nested = 2;
  nested |= 1;
  return nested;
}
function started() {
  label: for (var start = next(); 0; 0) var later = 2;
  return [start, later];
}
function next() {
  return 7;
}
log.push(shadow(), outer, masked(), nested(), started().join("/"));
console.log(log.join(","));
```

## prints {"mode":"minify"}: code

```
var log=[];var outer=1;function shadow(){label:for(var i=5;0;0)var outer=2;outer++;return outer}function masked(){label:for(var j=5;0;0)var masked=2;masked&=0;return masked}function nested(){first:second:for(var k=5;0;0)var nested=2;nested|=1;return nested}function started(){label:for(var start=next();0;0)var later=2;return[start,later]}function next(){return 7}log.push(shadow(),outer,masked(),nested(),started().join("/"));console.log(log.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[],outer=1;function shadow(){var outer;return++outer}function masked(){var masked;return masked&0}function nested(){var nested;return nested|1}function started(){var start=next(),later;return[start,later]}function next(){return 7}log.push(shadow(),outer,masked(),nested(),started().join("/")),console.log(log.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var log=[],outer=1;function shadow(){var r;return++r}function masked(){var r;return r&0}function nested(){var r;return r|1}function started(){var e=next(),r;return[e,r]}function next(){return 7}log.push(shadow(),outer,masked(),nested(),started().join("/")),console.log(log.join(","));
```

## prints {"mode":"copy"}: code

```
var log = [];
var outer = 1;
function shadow() {
	label: for (var i = 5; 0; 0) var outer = 2;
	outer++;
	return outer;
}
function masked() {
	label: for (var j = 5; 0; 0) var masked = 2;
	masked &= 0;
	return masked;
}
function nested() {
	first: second: for (var k = 5; 0; 0) var nested = 2;
	nested |= 1;
	return nested;
}
function started() {
	label: for (var start = next(); 0; 0) var later = 2;
	return [start, later];
}
function next() {
	return 7;
}
log.push(shadow(), outer, masked(), nested(), started().join("/"));
console.log(log.join(","));

```
