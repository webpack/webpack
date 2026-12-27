## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] var[14,17] name[18,22] =[23,24] num[25,26] ;[26,27] var[28,31] name[32,37] =[38,39] num[40,41] ;[41,42] ([43,44] function[44,52] ([53,54] name[54,58] )[58,59] {[60,61] for[63,66] ([67,68] var[68,71] name[72,75] in[76,78] name[79,83] )[83,84] name[85,90] ++/--[90,92] ;[92,93] }[94,95] )[95,96] ([96,97] name[97,101] ++/--[101,103] +/-[104,105] string[106,114|107,113]="object" )[114,115] ;[115,116] name[117,120] .[120,121] name[121,125] ([125,126] name[126,131] )[131,132] ;[132,133] name[134,139] =[140,141] num[142,143] ;[143,144] ([145,146] function[146,154] ([155,156] name[156,160] )[160,161] {[162,163] for[165,168] ([169,170] var[170,173] name[174,178] name[179,181] name[182,186] )[186,187] name[188,193] ++/--[193,195] ;[195,196] }[197,198] )[198,199] ([199,200] name[200,204] ++/--[204,206] +/-[207,208] string[209,217|210,216]="object" )[217,218] ;[218,219] name[220,223] .[223,224] name[224,228] ([228,229] name[229,234] )[234,235] ;[235,236] var[237,240] name[241,245] =[246,247] string[248,250|249,249]="" ;[250,251] ([252,253] function[253,261] ([262,263] name[263,267] )[267,268] {[269,270] for[272,275] ([276,277] var[277,280] name[281,284] in[285,287] name[288,292] )[292,293] name[294,298] _=[299,301] name[302,305] ;[305,306] }[307,308] )[308,309] ([309,310] string[310,313|311,312]="x" +/-[314,315] name[316,320] ++/--[320,322] )[322,323] ;[323,324] name[325,328] .[328,329] name[329,333] ([333,334] name[334,338] )[338,339] ;[339,340] ([341,342] function[342,350] ([351,352] name[352,356] )[356,357] {[358,359] }[359,360] )[360,361] ([361,362] name[362,366] ++/--[366,368] +/-[369,370] string[371,379|372,378]="unread" )[379,380] ;[380,381] name[382,385] .[385,386] name[386,390] ([390,391] name[391,395] )[395,396] ;[396,397] name[398,405] .[405,406] name[406,409] ([409,410] name[410,413] .[413,414] name[414,418] ([418,419] string[419,422|420,421]="," )[422,423] )[423,424] ;[424,425] end=426
```

## parses: tree

```
Program[0,426] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: VariableDeclaration[14,27] kind="var"
    declarations: VariableDeclarator[18,26]
      id: Identifier[18,22] name="step"
      init: Literal[25,26] value=1 raw="1"
  body[2]: VariableDeclaration[28,42] kind="var"
    declarations: VariableDeclarator[32,41]
      id: Identifier[32,37] name="count"
      init: Literal[40,41] value=0 raw="0"
  body[3]: ExpressionStatement[43,116]
    expression: CallExpression[43,115]
      callee: FunctionExpression[44,95]
        params: Identifier[54,58] name="text"
        body: BlockStatement[60,95]
          body: ForInStatement[63,93]
            left: VariableDeclaration[68,75] kind="var"
              declarations: VariableDeclarator[72,75]
                id: Identifier[72,75] name="key"
            right: Identifier[79,83] name="text"
            body: ExpressionStatement[85,93]
              expression: UpdateExpression[85,92] operator="++"
                argument: Identifier[85,90] name="count"
      arguments: BinaryExpression[97,114] operator="+"
        left: UpdateExpression[97,103] operator="++"
          argument: Identifier[97,101] name="step"
        right: Literal[106,114] value="object" raw="\"object\""
  body[4]: ExpressionStatement[117,133]
    expression: CallExpression[117,132]
      callee: MemberExpression[117,125]
        object: Identifier[117,120] name="log"
        property: Identifier[121,125] name="push"
      arguments: Identifier[126,131] name="count"
  body[5]: ExpressionStatement[134,144]
    expression: AssignmentExpression[134,143] operator="="
      left: Identifier[134,139] name="count"
      right: Literal[142,143] value=0 raw="0"
  body[6]: ExpressionStatement[145,219]
    expression: CallExpression[145,218]
      callee: FunctionExpression[146,198]
        params: Identifier[156,160] name="text"
        body: BlockStatement[162,198]
          body: ForOfStatement[165,196]
            left: VariableDeclaration[170,178] kind="var"
              declarations: VariableDeclarator[174,178]
                id: Identifier[174,178] name="item"
            right: Identifier[182,186] name="text"
            body: ExpressionStatement[188,196]
              expression: UpdateExpression[188,195] operator="++"
                argument: Identifier[188,193] name="count"
      arguments: BinaryExpression[200,217] operator="+"
        left: UpdateExpression[200,206] operator="++"
          argument: Identifier[200,204] name="step"
        right: Literal[209,217] value="object" raw="\"object\""
  body[7]: ExpressionStatement[220,236]
    expression: CallExpression[220,235]
      callee: MemberExpression[220,228]
        object: Identifier[220,223] name="log"
        property: Identifier[224,228] name="push"
      arguments: Identifier[229,234] name="count"
  body[8]: VariableDeclaration[237,251] kind="var"
    declarations: VariableDeclarator[241,250]
      id: Identifier[241,245] name="keys"
      init: Literal[248,250] raw="\"\""
  body[9]: ExpressionStatement[252,324]
    expression: CallExpression[252,323]
      callee: FunctionExpression[253,308]
        params: Identifier[263,267] name="text"
        body: BlockStatement[269,308]
          body: ForInStatement[272,306]
            left: VariableDeclaration[277,284] kind="var"
              declarations: VariableDeclarator[281,284]
                id: Identifier[281,284] name="key"
            right: Identifier[288,292] name="text"
            body: ExpressionStatement[294,306]
              expression: AssignmentExpression[294,305] operator="+="
                left: Identifier[294,298] name="keys"
                right: Identifier[302,305] name="key"
      arguments: BinaryExpression[310,322] operator="+"
        left: Literal[310,313] value="x" raw="\"x\""
        right: UpdateExpression[316,322] operator="++"
          argument: Identifier[316,320] name="step"
  body[10]: ExpressionStatement[325,340]
    expression: CallExpression[325,339]
      callee: MemberExpression[325,333]
        object: Identifier[325,328] name="log"
        property: Identifier[329,333] name="push"
      arguments: Identifier[334,338] name="keys"
  body[11]: ExpressionStatement[341,381]
    expression: CallExpression[341,380]
      callee: FunctionExpression[342,360]
        params: Identifier[352,356] name="text"
        body: BlockStatement[358,360]
      arguments: BinaryExpression[362,379] operator="+"
        left: UpdateExpression[362,368] operator="++"
          argument: Identifier[362,366] name="step"
        right: Literal[371,379] value="unread" raw="\"unread\""
  body[12]: ExpressionStatement[382,397]
    expression: CallExpression[382,396]
      callee: MemberExpression[382,390]
        object: Identifier[382,385] name="log"
        property: Identifier[386,390] name="push"
      arguments: Identifier[391,395] name="step"
  body[13]: ExpressionStatement[398,425]
    expression: CallExpression[398,424]
      callee: MemberExpression[398,409]
        object: Identifier[398,405] name="console"
        property: Identifier[406,409] name="log"
      arguments: CallExpression[410,423]
        callee: MemberExpression[410,418]
          object: Identifier[410,413] name="log"
          property: Identifier[414,418] name="join"
        arguments: Literal[419,422] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
var log = [];
var step = 1;
var count = 0;
(
  function (text) {
    for (var key in text) count++;
  }
)(step++ + "object");
log.push(count);
count = 0;
(
  function (text) {
    for (var item of text) count++;
  }
)(step++ + "object");
log.push(count);
var keys = "";
(
  function (text) {
    for (var key in text) keys += key;
  }
)("x" + step++);
log.push(keys);
(function (text) {})(step++ + "unread");
log.push(step);
console.log(log.join(","));
```

## prints {"mode":"minify"}: code

```
var log=[];var step=1;var count=0;(function(text){for(var key in text)count++})(step+++"object");log.push(count);count=0;(function(text){for(var item of text)count++})(step+++"object");log.push(count);var keys="";(function(text){for(var key in text)keys+=key})("x"+step++);log.push(keys);(function(text){})(step+++"unread");log.push(step);console.log(log.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[],step=1,count=0;!function(text){for(var key in text)count++}(step+++"object"),log.push(count),count=0,function(text){for(var item of text)count++}(step+++"object"),log.push(count);var keys="";!function(text){for(var key in text)keys+=key}("x"+step++),log.push(keys),step+++"",log.push(step),console.log(log.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var log=[],step=1,count=0;!function(t){for(var o in t)count++}(step+++"object"),log.push(count),count=0,function(t){for(var o of t)count++}(step+++"object"),log.push(count);var keys="";!function(t){for(var o in t)keys+=o}("x"+step++),log.push(keys),step+++"",log.push(step),console.log(log.join(","));
```

## prints {"mode":"copy"}: code

```
var log = [];
var step = 1;
var count = 0;
(function (text) {
	for (var key in text) count++;
})(step++ + "object");
log.push(count);
count = 0;
(function (text) {
	for (var item of text) count++;
})(step++ + "object");
log.push(count);
var keys = "";
(function (text) {
	for (var key in text) keys += key;
})("x" + step++);
log.push(keys);
(function (text) {})(step++ + "unread");
log.push(step);
console.log(log.join(","));

```
