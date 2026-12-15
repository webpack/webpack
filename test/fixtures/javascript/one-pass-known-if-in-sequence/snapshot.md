## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,33] )[33,34] {[35,36] name[38,41] .[41,42] name[42,46] ([46,47] name[47,52] )[52,53] ;[53,54] return[56,62] name[63,68] ;[68,69] }[70,71] function[72,80] name[81,84] ([84,85] )[85,86] {[87,88] name[90,94] ([94,95] string[95,98|96,97]="a" )[98,99] ;[99,100] if[102,104] ([105,106] num[106,107] ==/!=/===/!==[108,111] num[112,113] )[113,114] name[115,119] ([119,120] string[120,123|121,122]="b" )[123,124] ;[124,125] else[127,131] name[132,136] ([136,137] string[137,144|138,143]="never" )[144,145] ;[145,146] name[148,152] ([152,153] string[153,156|154,155]="c" )[156,157] ;[157,158] if[160,162] ([163,164] string[164,167|165,166]="x" ==/!=/===/!==[168,170] string[171,174|172,173]="y" )[174,175] name[176,180] ([180,181] string[181,188|182,187]="never" )[188,189] ;[189,190] if[192,194] ([195,196] !/~[196,197] num[197,198] )[198,199] ([202,203] function[203,211] ([212,213] )[213,214] {[215,216] if[220,222] ([223,224] name[224,227] .[227,228] name[228,234] )[234,235] name[236,240] ([240,241] string[241,244|242,243]="d" )[244,245] ;[245,246] for[250,253] ([254,255] var[255,258] name[259,260] =[261,262] num[263,264] ;[264,265] name[266,267] </>/<=/>=[268,269] num[270,271] ;[271,272] name[273,274] ++/--[274,276] )[276,277] name[278,282] ([282,283] name[283,284] )[284,285] ;[285,286] }[289,290] )[290,291] ([291,292] )[292,293] ;[293,294] return[296,302] name[303,307] ([307,308] string[308,311|309,310]="e" )[311,312] ;[312,313] }[314,315] name[316,319] ([319,320] )[320,321] ;[321,322] name[323,326] ([326,327] )[327,328] ;[328,329] name[330,334] ([334,335] string[335,338|336,337]="f" )[338,339] ;[339,340] if[341,343] ([344,345] num[345,346] </>/<=/>=[347,348] num[349,350] )[350,351] name[352,356] ([356,357] string[357,360|358,359]="g" )[360,361] ;[361,362] for[363,366] ([367,368] ;[368,369] ;[369,370] )[370,371] {[372,373] name[375,379] ([379,380] string[380,383|381,382]="h" )[383,384] ;[384,385] if[387,389] ([390,391] num[391,392] )[392,393] name[394,398] ([398,399] string[399,402|400,401]="i" )[402,403] ;[403,404] break[406,411] ;[411,412] }[413,414] name[415,422] .[422,423] name[423,426] ([426,427] name[427,430] .[430,431] name[431,435] ([435,436] )[436,437] )[437,438] ;[438,439] end=440
```

## parses: tree

```
Program[0,440] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,71]
    id: Identifier[23,27] name="note"
    params: Identifier[28,33] name="value"
    body: BlockStatement[35,71]
      body[0]: ExpressionStatement[38,54]
        expression: CallExpression[38,53]
          callee: MemberExpression[38,46]
            object: Identifier[38,41] name="log"
            property: Identifier[42,46] name="push"
          arguments: Identifier[47,52] name="value"
      body[1]: ReturnStatement[56,69]
        argument: Identifier[63,68] name="value"
  body[2]: FunctionDeclaration[72,315]
    id: Identifier[81,84] name="run"
    body: BlockStatement[87,315]
      body[0]: ExpressionStatement[90,100]
        expression: CallExpression[90,99]
          callee: Identifier[90,94] name="note"
          arguments: Literal[95,98] value="a" raw="\"a\""
      body[1]: IfStatement[102,146]
        test: BinaryExpression[106,113] operator="!=="
          left: Literal[106,107] value=1 raw="1"
          right: Literal[112,113] value=2 raw="2"
        consequent: ExpressionStatement[115,125]
          expression: CallExpression[115,124]
            callee: Identifier[115,119] name="note"
            arguments: Literal[120,123] value="b" raw="\"b\""
        alternate: ExpressionStatement[132,146]
          expression: CallExpression[132,145]
            callee: Identifier[132,136] name="note"
            arguments: Literal[137,144] value="never" raw="\"never\""
      body[2]: ExpressionStatement[148,158]
        expression: CallExpression[148,157]
          callee: Identifier[148,152] name="note"
          arguments: Literal[153,156] value="c" raw="\"c\""
      body[3]: IfStatement[160,190]
        test: BinaryExpression[164,174] operator="=="
          left: Literal[164,167] value="x" raw="\"x\""
          right: Literal[171,174] value="y" raw="\"y\""
        consequent: ExpressionStatement[176,190]
          expression: CallExpression[176,189]
            callee: Identifier[176,180] name="note"
            arguments: Literal[181,188] value="never" raw="\"never\""
      body[4]: IfStatement[192,294]
        test: UnaryExpression[196,198] prefix operator="!"
          argument: Literal[197,198] value=0 raw="0"
        consequent: ExpressionStatement[202,294]
          expression: CallExpression[202,293]
            callee: FunctionExpression[203,290]
              body: BlockStatement[215,290]
                body[0]: IfStatement[220,246]
                  test: MemberExpression[224,234]
                    object: Identifier[224,227] name="log"
                    property: Identifier[228,234] name="length"
                  consequent: ExpressionStatement[236,246]
                    expression: CallExpression[236,245]
                      callee: Identifier[236,240] name="note"
                      arguments: Literal[241,244] value="d" raw="\"d\""
                body[1]: ForStatement[250,286]
                  init: VariableDeclaration[255,264] kind="var"
                    declarations: VariableDeclarator[259,264]
                      id: Identifier[259,260] name="i"
                      init: Literal[263,264] value=0 raw="0"
                  test: BinaryExpression[266,271] operator="<"
                    left: Identifier[266,267] name="i"
                    right: Literal[270,271] value=2 raw="2"
                  update: UpdateExpression[273,276] operator="++"
                    argument: Identifier[273,274] name="i"
                  body: ExpressionStatement[278,286]
                    expression: CallExpression[278,285]
                      callee: Identifier[278,282] name="note"
                      arguments: Identifier[283,284] name="i"
      body[5]: ReturnStatement[296,313]
        argument: CallExpression[303,312]
          callee: Identifier[303,307] name="note"
          arguments: Literal[308,311] value="e" raw="\"e\""
  body[3]: ExpressionStatement[316,322]
    expression: CallExpression[316,321]
      callee: Identifier[316,319] name="run"
  body[4]: ExpressionStatement[323,329]
    expression: CallExpression[323,328]
      callee: Identifier[323,326] name="run"
  body[5]: ExpressionStatement[330,340]
    expression: CallExpression[330,339]
      callee: Identifier[330,334] name="note"
      arguments: Literal[335,338] value="f" raw="\"f\""
  body[6]: IfStatement[341,362]
    test: BinaryExpression[345,350] operator=">"
      left: Literal[345,346] value=2 raw="2"
      right: Literal[349,350] value=1 raw="1"
    consequent: ExpressionStatement[352,362]
      expression: CallExpression[352,361]
        callee: Identifier[352,356] name="note"
        arguments: Literal[357,360] value="g" raw="\"g\""
  body[7]: ForStatement[363,414]
    body: BlockStatement[372,414]
      body[0]: ExpressionStatement[375,385]
        expression: CallExpression[375,384]
          callee: Identifier[375,379] name="note"
          arguments: Literal[380,383] value="h" raw="\"h\""
      body[1]: IfStatement[387,404]
        test: Literal[391,392] value=1 raw="1"
        consequent: ExpressionStatement[394,404]
          expression: CallExpression[394,403]
            callee: Identifier[394,398] name="note"
            arguments: Literal[399,402] value="i" raw="\"i\""
      body[2]: BreakStatement[406,412]
  body[8]: ExpressionStatement[415,439]
    expression: CallExpression[415,438]
      callee: MemberExpression[415,426]
        object: Identifier[415,422] name="console"
        property: Identifier[423,426] name="log"
      arguments: CallExpression[427,437]
        callee: MemberExpression[427,435]
          object: Identifier[427,430] name="log"
          property: Identifier[431,435] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function note(value) {
  log.push(value);
  return value;
}
function run() {
  note("a");
  if (1 !== 2) note("b"); else note("never");
  note("c");
  if ("x" == "y") note("never");
  if (!0) (
    function() {
      if (log.length) note("d");
      for (var i = 0; i < 2; i++) note(i);
    }
  )();
  return note("e");
}
run();
run();
note("f");
if (2 > 1) note("g");
for (;;) {
  note("h");
  if (1) note("i");
  break;
}
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function note(value){log.push(value);return value}function run(){note("a");if(1!==2)note("b");else note("never");note("c");if("x"=="y")note("never");if(!0)(function(){if(log.length)note("d");for(var i=0;i<2;i++)note(i)})();return note("e")}run();run();note("f");if(2>1)note("g");for(;;){note("h");if(1)note("i");break}console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function note(value){return log.push(value),value}function run(){note("a"),note("b"),note("c");(function(){log.length&&note("d");for(var i=0;i<2;i++)note(i)})();return note("e")}for(run(),run(),note("f"),note("g");;){note("h"),note("i");break}console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function note(value){return log.push(value),value}function run(){note("a"),note("b"),note("c");(function(){log.length&&note("d");for(var i=0;i<2;i++)note(i)})();return note("e")}for(run(),run(),note("f"),note("g");;){note("h"),note("i");break}console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function note(value) {
	log.push(value);
	return value;
}
function run() {
	note("a");
	if (1 !== 2) note("b");
	else note("never");
	note("c");
	if ("x" == "y") note("never");
	if (!0)
		(function () {
			if (log.length) note("d");
			for (var i = 0; i < 2; i++) note(i);
		})();
	return note("e");
}
run();
run();
note("f");
if (2 > 1) note("g");
for (;;) {
	note("h");
	if (1) note("i");
	break;
}
console.log(log.join());

```
