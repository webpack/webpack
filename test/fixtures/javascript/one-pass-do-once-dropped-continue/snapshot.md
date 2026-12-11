## tokenizes: tokens

```
comment[0,75|2,75|0,2]// comment[76,147|78,147|76,78]// var[148,151] name[152,153] =[154,155] num[156,157] ,[157,158] name[160,161] =[162,163] num[164,165] ;[165,166] do[167,169] {[170,171] name[173,174] ++/--[174,176] ;[176,177] if[179,181] ([182,183] !/~[183,184] ++/--[184,186] name[186,187] )[187,188] continue[189,197] ;[197,198] name[200,201] =[202,203] num[204,205] +/-[206,207] name[208,209] ;[209,210] }[211,212] while[213,218] ([219,220] num[220,221] )[221,222] ;[222,223] name[224,231] .[231,232] name[232,235] ([235,236] name[236,237] ,[237,238] name[239,240] )[240,241] ;[241,242] for[243,246] ([247,248] var[248,251] name[252,253] =[254,255] num[256,257] ;[257,258] name[259,260] </>/<=/>=[261,262] num[263,264] ;[264,265] name[266,267] ++/--[267,269] )[269,270] {[271,272] do[274,276] {[277,278] name[281,288] .[288,289] name[289,292] ([292,293] name[293,294] )[294,295] ;[295,296] if[299,301] ([302,303] name[303,304] ==/!=/===/!==[305,307] num[308,309] )[309,310] continue[311,319] ;[319,320] name[323,330] .[330,331] name[331,334] ([334,335] string[335,338|336,337]="b" )[338,339] ;[339,340] }[342,343] while[344,349] ([350,351] num[351,352] )[352,353] ;[353,354] name[356,363] .[363,364] name[364,367] ([367,368] string[368,371|369,370]="e" )[371,372] ;[372,373] }[374,375] var[376,379] name[380,381] =[382,383] num[384,385] ;[385,386] do[387,389] {[390,391] name[393,394] ++/--[394,396] ;[396,397] if[399,401] ([402,403] name[403,404] </>/<=/>=[405,406] num[407,408] )[408,409] break[410,415] ;[415,416] name[418,425] .[425,426] name[426,429] ([429,430] string[430,440|431,439]="continue" ,[440,441] name[442,443] )[443,444] ;[444,445] }[446,447] while[448,453] ([454,455] num[455,456] )[456,457] ;[457,458] name[459,466] .[466,467] name[467,470] ([470,471] name[471,472] )[472,473] ;[473,474] end=475
```

## parses: tree

```
Program[0,475] sourceType="module"
  body[0]: VariableDeclaration[148,166] kind="var"
    declarations[0]: VariableDeclarator[152,157]
      id: Identifier[152,153] name="b"
      init: Literal[156,157] value=1 raw="1"
    declarations[1]: VariableDeclarator[160,165]
      id: Identifier[160,161] name="c"
      init: Literal[164,165] value=0 raw="0"
  body[1]: DoWhileStatement[167,223]
    body: BlockStatement[170,212]
      body[0]: ExpressionStatement[173,177]
        expression: UpdateExpression[173,176] operator="++"
          argument: Identifier[173,174] name="c"
      body[1]: IfStatement[179,198]
        test: UnaryExpression[183,187] prefix operator="!"
          argument: UpdateExpression[184,187] prefix operator="--"
            argument: Identifier[186,187] name="b"
        consequent: ContinueStatement[189,198]
      body[2]: ExpressionStatement[200,210]
        expression: AssignmentExpression[200,209] operator="="
          left: Identifier[200,201] name="c"
          right: BinaryExpression[204,209] operator="+"
            left: Literal[204,205] value=1 raw="1"
            right: Identifier[208,209] name="c"
    test: Literal[220,221] value=0 raw="0"
  body[2]: ExpressionStatement[224,242]
    expression: CallExpression[224,241]
      callee: MemberExpression[224,235]
        object: Identifier[224,231] name="console"
        property: Identifier[232,235] name="log"
      arguments[0]: Identifier[236,237] name="b"
      arguments[1]: Identifier[239,240] name="c"
  body[3]: ForStatement[243,375]
    init: VariableDeclaration[248,257] kind="var"
      declarations: VariableDeclarator[252,257]
        id: Identifier[252,253] name="i"
        init: Literal[256,257] value=0 raw="0"
    test: BinaryExpression[259,264] operator="<"
      left: Identifier[259,260] name="i"
      right: Literal[263,264] value=3 raw="3"
    update: UpdateExpression[266,269] operator="++"
      argument: Identifier[266,267] name="i"
    body: BlockStatement[271,375]
      body[0]: DoWhileStatement[274,354]
        body: BlockStatement[277,343]
          body[0]: ExpressionStatement[281,296]
            expression: CallExpression[281,295]
              callee: MemberExpression[281,292]
                object: Identifier[281,288] name="console"
                property: Identifier[289,292] name="log"
              arguments: Identifier[293,294] name="i"
          body[1]: IfStatement[299,320]
            test: BinaryExpression[303,309] operator="=="
              left: Identifier[303,304] name="i"
              right: Literal[308,309] value=1 raw="1"
            consequent: ContinueStatement[311,320]
          body[2]: ExpressionStatement[323,340]
            expression: CallExpression[323,339]
              callee: MemberExpression[323,334]
                object: Identifier[323,330] name="console"
                property: Identifier[331,334] name="log"
              arguments: Literal[335,338] value="b" raw="\"b\""
        test: Literal[351,352] value=0 raw="0"
      body[1]: ExpressionStatement[356,373]
        expression: CallExpression[356,372]
          callee: MemberExpression[356,367]
            object: Identifier[356,363] name="console"
            property: Identifier[364,367] name="log"
          arguments: Literal[368,371] value="e" raw="\"e\""
  body[4]: VariableDeclaration[376,386] kind="var"
    declarations: VariableDeclarator[380,385]
      id: Identifier[380,381] name="n"
      init: Literal[384,385] value=0 raw="0"
  body[5]: DoWhileStatement[387,458]
    body: BlockStatement[390,447]
      body[0]: ExpressionStatement[393,397]
        expression: UpdateExpression[393,396] operator="++"
          argument: Identifier[393,394] name="n"
      body[1]: IfStatement[399,416]
        test: BinaryExpression[403,408] operator=">"
          left: Identifier[403,404] name="n"
          right: Literal[407,408] value=9 raw="9"
        consequent: BreakStatement[410,416]
      body[2]: ExpressionStatement[418,445]
        expression: CallExpression[418,444]
          callee: MemberExpression[418,429]
            object: Identifier[418,425] name="console"
            property: Identifier[426,429] name="log"
          arguments[0]: Literal[430,440] value="continue" raw="\"continue\""
          arguments[1]: Identifier[442,443] name="n"
    test: Literal[455,456] value=0 raw="0"
  body[6]: ExpressionStatement[459,474]
    expression: CallExpression[459,473]
      callee: MemberExpression[459,470]
        object: Identifier[459,466] name="console"
        property: Identifier[467,470] name="log"
      arguments: Identifier[471,472] name="n"
```

## prints {"mode":"beautify"}: code

```
var b = 1, c = 0;
do {
  c++;
  if (!--b) continue;
  c = 1 + c;
} while (0);
console.log(b, c);
for (var i = 0; i < 3; i++) {
  do {
    console.log(i);
    if (i == 1) continue;
    console.log("b");
  } while (0);
  console.log("e");
}
var n = 0;
do {
  n++;
  if (n > 9) break;
  console.log("continue", n);
} while (0);
console.log(n);
```

## prints {"mode":"minify"}: code

```
var b=1,c=0;do{c++;if(!--b)continue;c=1+c}while(0);console.log(b,c);for(var i=0;i<3;i++){do{console.log(i);if(i==1)continue;console.log("b")}while(0);console.log("e")}var n=0;do{n++;if(n>9)break;console.log("continue",n)}while(0);console.log(n);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var b=1,c=0;c++;!--b||(c=1+c);console.log(b,c);for(var i=0;i<3;i++){console.log(i);i==1||console.log("b");console.log("e")}var n=0;do{n++;if(n>9)break;console.log("continue",n)}while(0);console.log(n);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var b=1,c=0;c++;!--b||(c=1+c);console.log(b,c);for(var i=0;i<3;i++){console.log(i);i==1||console.log("b");console.log("e")}var n=0;do{n++;if(n>9)break;console.log("continue",n)}while(0);console.log(n);
```

## prints {"mode":"copy"}: code

```
// A `do` loop whose test is false runs its body once, and unwraps where no
// `break` or `continue` prints in it, those it holds printing nothing.
var b = 1,
	c = 0;
do {
	c++;
	if (!--b) continue;
	c = 1 + c;
} while (0);
console.log(b, c);
for (var i = 0; i < 3; i++) {
	do {
		console.log(i);
		if (i == 1) continue;
		console.log("b");
	} while (0);
	console.log("e");
}
var n = 0;
do {
	n++;
	if (n > 9) break;
	console.log("continue", n);
} while (0);
console.log(n);

```
