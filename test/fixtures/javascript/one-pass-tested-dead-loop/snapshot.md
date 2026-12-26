## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,28] ([28,29] )[29,30] {[31,32] name[34,39] ++/--[39,41] ;[41,42] return[44,50] name[51,56] ;[56,57] }[58,59] function[60,68] name[69,73] ([73,74] )[74,75] {[76,77] name[79,86] .[86,87] name[87,90] ([90,91] [[91,92] ][92,93] .[93,94] name[94,99] .[99,100] name[100,104] ([104,105] name[105,114] )[114,115] .[115,116] name[116,120] ([120,121] )[121,122] )[122,123] ;[123,124] }[125,126] var[127,130] name[131,136] =[137,138] name[139,143] ([143,144] )[144,145] ;[145,146] for[147,150] ([151,152] var[152,155] name[156,157] =[158,159] name[160,164] ([164,165] )[165,166] ,[166,167] name[168,169] =[170,171] num[172,173] ;[173,174] ([175,176] name[176,180] ([180,181] )[181,182] ,[182,183] num[184,185] )[185,186] +/-[187,188] num[189,190] &&[191,193] name[194,195] </>/<=/>=[196,197] num[198,199] ;[199,200] )[201,202] {[203,204] var[206,209] name[210,211] =[212,213] ([214,215] function[215,223] ([224,225] )[225,226] {[227,228] name[231,235] ([235,236] )[236,237] ;[237,238] }[240,241] )[241,242] ([242,243] name[243,244] ++/--[244,246] )[246,247] ;[247,248] }[249,250] name[251,255] ([255,256] name[256,261] ,[261,262] name[263,264] ,[264,265] name[266,267] ,[267,268] name[269,274] )[274,275] ;[275,276] var[277,280] name[281,282] =[283,284] num[285,286] ;[286,287] for[288,291] ([292,293] ;[293,294] ([295,296] name[296,300] ([300,301] )[301,302] ,[302,303] num[304,305] )[305,306] ;[306,307] )[308,309] {[310,311] var[313,316] name[317,318] ;[318,319] }[320,321] name[322,326] ([326,327] name[327,328] ,[328,329] name[330,331] ,[331,332] name[333,338] )[338,339] ;[339,340] for[341,344] ([345,346] ([346,347] name[347,348] =[349,350] name[351,355] ([355,356] )[356,357] )[357,358] ;[358,359] ([360,361] name[361,365] ([365,366] )[366,367] ,[367,368] string[369,372|370,371]="x" )[372,373] *[374,375] num[376,377] ;[377,378] )[379,380] {[381,382] }[382,383] name[384,388] ([388,389] name[389,390] ,[390,391] name[392,397] )[397,398] ;[398,399] if[400,402] ([403,404] ([404,405] name[405,409] ([409,410] )[410,411] ,[411,412] num[413,414] )[414,415] +/-[416,417] num[418,419] )[419,420] name[421,425] ([425,426] string[426,433|427,432]="never" )[433,434] ;[434,435] else[436,440] name[441,445] ([445,446] string[446,452|447,451]="else" ,[452,453] name[454,459] )[459,460] ;[460,461] for[462,465] ([466,467] var[467,470] name[471,472] =[473,474] name[475,479] ([479,480] )[480,481] ;[481,482] num[483,484] +/-[485,486] ([487,488] name[488,492] ([492,493] )[493,494] ,[494,495] num[496,497] )[497,498] ;[498,499] )[500,501] {[502,503] var[505,508] name[509,510] ;[510,511] }[512,513] name[514,518] ([518,519] name[519,520] ,[520,521] name[522,523] )[523,524] ;[524,525] for[526,529] ([530,531] var[531,534] name[535,536] in[537,539] {[540,541] }[541,542] )[542,543] for[544,547] ([548,549] ;[549,550] ([551,552] name[552,556] ([556,557] )[557,558] ,[558,559] num[560,561] )[561,562] ;[562,563] )[564,565] var[566,569] name[570,571] =[572,573] num[574,575] ;[575,576] name[577,581] ([581,582] name[582,583] ,[583,584] name[585,586] ,[586,587] name[588,593] )[593,594] ;[594,595] end=596
```

## parses: tree

```
Program[0,596] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="count"
      init: Literal[12,13] value=0 raw="0"
  body[1]: FunctionDeclaration[15,59]
    id: Identifier[24,28] name="step"
    body: BlockStatement[31,59]
      body[0]: ExpressionStatement[34,42]
        expression: UpdateExpression[34,41] operator="++"
          argument: Identifier[34,39] name="count"
      body[1]: ReturnStatement[44,57]
        argument: Identifier[51,56] name="count"
  body[2]: FunctionDeclaration[60,126]
    id: Identifier[69,73] name="show"
    body: BlockStatement[76,126]
      body: ExpressionStatement[79,124]
        expression: CallExpression[79,123]
          callee: MemberExpression[79,90]
            object: Identifier[79,86] name="console"
            property: Identifier[87,90] name="log"
          arguments: CallExpression[91,122]
            callee: MemberExpression[91,120]
              object: CallExpression[91,115]
                callee: MemberExpression[91,104]
                  object: MemberExpression[91,99]
                    object: ArrayExpression[91,93]
                    property: Identifier[94,99] name="slice"
                  property: Identifier[100,104] name="call"
                arguments: Identifier[105,114] name="arguments"
              property: Identifier[116,120] name="join"
  body[3]: VariableDeclaration[127,146] kind="var"
    declarations: VariableDeclarator[131,145]
      id: Identifier[131,136] name="first"
      init: CallExpression[139,145]
        callee: Identifier[139,143] name="step"
  body[4]: ForStatement[147,250]
    init: VariableDeclaration[152,173] kind="var"
      declarations[0]: VariableDeclarator[156,166]
        id: Identifier[156,157] name="a"
        init: CallExpression[160,166]
          callee: Identifier[160,164] name="step"
      declarations[1]: VariableDeclarator[168,173]
        id: Identifier[168,169] name="b"
        init: Literal[172,173] value=5 raw="5"
    test: LogicalExpression[175,199] operator="&&"
      left: BinaryExpression[175,190] operator="-"
        left: SequenceExpression[176,185]
          expressions[0]: CallExpression[176,182]
            callee: Identifier[176,180] name="step"
          expressions[1]: Literal[184,185] value=3 raw="3"
        right: Literal[189,190] value=3 raw="3"
      right: BinaryExpression[194,199] operator=">"
        left: Identifier[194,195] name="b"
        right: Literal[198,199] value=0 raw="0"
    body: BlockStatement[203,250]
      body: VariableDeclaration[206,248] kind="var"
        declarations: VariableDeclarator[210,247]
          id: Identifier[210,211] name="c"
          init: CallExpression[214,247]
            callee: FunctionExpression[215,241]
              body: BlockStatement[227,241]
                body: ExpressionStatement[231,238]
                  expression: CallExpression[231,237]
                    callee: Identifier[231,235] name="step"
            arguments: UpdateExpression[243,246] operator="++"
              argument: Identifier[243,244] name="a"
  body[5]: ExpressionStatement[251,276]
    expression: CallExpression[251,275]
      callee: Identifier[251,255] name="show"
      arguments[0]: Identifier[256,261] name="first"
      arguments[1]: Identifier[263,264] name="a"
      arguments[2]: Identifier[266,267] name="c"
      arguments[3]: Identifier[269,274] name="count"
  body[6]: VariableDeclaration[277,287] kind="var"
    declarations: VariableDeclarator[281,286]
      id: Identifier[281,282] name="d"
      init: Literal[285,286] value=1 raw="1"
  body[7]: ForStatement[288,321]
    test: SequenceExpression[296,305]
      expressions[0]: CallExpression[296,302]
        callee: Identifier[296,300] name="step"
      expressions[1]: Literal[304,305] value=0 raw="0"
    body: BlockStatement[310,321]
      body: VariableDeclaration[313,319] kind="var"
        declarations: VariableDeclarator[317,318]
          id: Identifier[317,318] name="e"
  body[8]: ExpressionStatement[322,340]
    expression: CallExpression[322,339]
      callee: Identifier[322,326] name="show"
      arguments[0]: Identifier[327,328] name="d"
      arguments[1]: Identifier[330,331] name="e"
      arguments[2]: Identifier[333,338] name="count"
  body[9]: ForStatement[341,383]
    init: AssignmentExpression[347,357] operator="="
      left: Identifier[347,348] name="d"
      right: CallExpression[351,357]
        callee: Identifier[351,355] name="step"
    test: BinaryExpression[360,377] operator="*"
      left: SequenceExpression[361,372]
        expressions[0]: CallExpression[361,367]
          callee: Identifier[361,365] name="step"
        expressions[1]: Literal[369,372] value="x" raw="\"x\""
      right: Literal[376,377] value=1 raw="1"
    body: BlockStatement[381,383]
  body[10]: ExpressionStatement[384,399]
    expression: CallExpression[384,398]
      callee: Identifier[384,388] name="show"
      arguments[0]: Identifier[389,390] name="d"
      arguments[1]: Identifier[392,397] name="count"
  body[11]: IfStatement[400,461]
    test: BinaryExpression[404,419] operator="-"
      left: SequenceExpression[405,414]
        expressions[0]: CallExpression[405,411]
          callee: Identifier[405,409] name="step"
        expressions[1]: Literal[413,414] value=1 raw="1"
      right: Literal[418,419] value=1 raw="1"
    consequent: ExpressionStatement[421,435]
      expression: CallExpression[421,434]
        callee: Identifier[421,425] name="show"
        arguments: Literal[426,433] value="never" raw="\"never\""
    alternate: ExpressionStatement[441,461]
      expression: CallExpression[441,460]
        callee: Identifier[441,445] name="show"
        arguments[0]: Literal[446,452] value="else" raw="\"else\""
        arguments[1]: Identifier[454,459] name="count"
  body[12]: ForStatement[462,513]
    init: VariableDeclaration[467,481] kind="var"
      declarations: VariableDeclarator[471,481]
        id: Identifier[471,472] name="f"
        init: CallExpression[475,481]
          callee: Identifier[475,479] name="step"
    test: BinaryExpression[483,498] operator="+"
      left: Literal[483,484] value=0 raw="0"
      right: SequenceExpression[488,497]
        expressions[0]: CallExpression[488,494]
          callee: Identifier[488,492] name="step"
        expressions[1]: Literal[496,497] value=0 raw="0"
    body: BlockStatement[502,513]
      body: VariableDeclaration[505,511] kind="var"
        declarations: VariableDeclarator[509,510]
          id: Identifier[509,510] name="g"
  body[13]: ExpressionStatement[514,525]
    expression: CallExpression[514,524]
      callee: Identifier[514,518] name="show"
      arguments[0]: Identifier[519,520] name="f"
      arguments[1]: Identifier[522,523] name="g"
  body[14]: ForInStatement[526,576]
    left: VariableDeclaration[531,536] kind="var"
      declarations: VariableDeclarator[535,536]
        id: Identifier[535,536] name="h"
    right: ObjectExpression[540,542]
    body: ForStatement[544,576]
      test: SequenceExpression[552,561]
        expressions[0]: CallExpression[552,558]
          callee: Identifier[552,556] name="step"
        expressions[1]: Literal[560,561] value=0 raw="0"
      body: VariableDeclaration[566,576] kind="var"
        declarations: VariableDeclarator[570,575]
          id: Identifier[570,571] name="i"
          init: Literal[574,575] value=1 raw="1"
  body[15]: ExpressionStatement[577,595]
    expression: CallExpression[577,594]
      callee: Identifier[577,581] name="show"
      arguments[0]: Identifier[582,583] name="h"
      arguments[1]: Identifier[585,586] name="i"
      arguments[2]: Identifier[588,593] name="count"
```

## prints {"mode":"beautify"}: code

```
var count = 0;
function step() {
  count++;
  return count;
}
function show() {
  console.log([].slice.call(arguments).join());
}
var first = step();
for (var a = step(), b = 5; (step(), 3) - 3 && b > 0;) {
  var c =
    function () {
      step();
    }(a++);
}
show(first, a, c, count);
var d = 1;
for (;step(), 0;) {
  var e;
}
show(d, e, count);
for (d = step(); (step(), "x") * 1;) {}
show(d, count);
if ((step(), 1) - 1) show("never"); else show("else", count);
for (var f = step(); 0 + (step(), 0);) {
  var g;
}
show(f, g);
for (var h in {}) for (;step(), 0;) var i = 1;
show(h, i, count);
```

## prints {"mode":"minify"}: code

```
var count=0;function step(){count++;return count}function show(){console.log([].slice.call(arguments).join())}var first=step();for(var a=step(),b=5;(step(),3)-3&&b>0;){var c=function(){step()}(a++)}show(first,a,c,count);var d=1;for(;step(),0;){var e}show(d,e,count);for(d=step();(step(),"x")*1;){}show(d,count);if((step(),1)-1)show("never");else show("else",count);for(var f=step();0+(step(),0);){var g}show(f,g);for(var h in{})for(;step(),0;)var i=1;show(h,i,count);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var count=0,c,e,g;function step(){return count++,count}function show(){console.log([].slice.call(arguments).join())}var first=step(),a=step();step(),show(first,a,c,count);var d=1;step(),show(d,e,count),d=step(),step(),show(d,count),step(),show("else",count);var f=step();step(),show(f,g);for(var h in{})for(;step(),0;)var i=1;show(h,i,count);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var count=0,c,e,g;function step(){return count++,count}function show(){console.log([].slice.call(arguments).join())}var first=step(),a=step(),b=5;step(),show(first,a,c,count);var d=1;step(),show(d,e,count),d=step(),step(),show(d,count),step(),show("else",count);var f=step();step(),show(f,g);for(var h in{})for(;step(),0;)var i=1;show(h,i,count);
```

## prints {"mode":"copy"}: code

```
var count = 0;
function step() {
	count++;
	return count;
}
function show() {
	console.log([].slice.call(arguments).join());
}
var first = step();
for (var a = step(), b = 5; (step(), 3) - 3 && b > 0; ) {
	var c = (function () {
		step();
	})(a++);
}
show(first, a, c, count);
var d = 1;
for (; (step(), 0); ) {
	var e;
}
show(d, e, count);
for ((d = step()); (step(), "x") * 1; ) {}
show(d, count);
if ((step(), 1) - 1) show("never");
else show("else", count);
for (var f = step(); 0 + (step(), 0); ) {
	var g;
}
show(f, g);
for (var h in {}) for (; (step(), 0); ) var i = 1;
show(h, i, count);

```
