## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,29] ,[29,30] name[31,32] )[32,33] {[34,35] if[37,39] ([40,41] name[41,42] )[42,43] if[46,48] ([49,50] name[50,51] )[51,52] return[53,59] string[60,66|61,65]="both" ;[66,67] else[70,74] return[75,81] string[82,89|83,88]="first" ;[89,90] return[92,98] string[99,105|100,104]="none" ;[105,106] }[107,108] function[109,117] name[118,124] ([124,125] name[125,126] ,[126,127] name[128,129] ,[129,130] name[131,132] )[132,133] {[134,135] if[137,139] ([140,141] name[141,142] )[142,143] if[146,148] ([149,150] name[150,151] )[151,152] return[153,159] num[160,161] ;[161,162] else[165,169] if[170,172] ([173,174] name[174,175] )[175,176] return[177,183] num[184,185] ;[185,186] else[189,193] return[194,200] num[201,202] ;[202,203] name[205,208] .[208,209] name[209,213] ([213,214] string[214,221|215,220]="after" )[221,222] ;[222,223] return[225,231] num[232,233] ;[233,234] }[235,236] name[237,240] .[240,241] name[241,245] ([245,246] name[246,250] ([250,251] num[251,252] ,[252,253] num[254,255] )[255,256] ,[256,257] name[258,262] ([262,263] num[263,264] ,[264,265] num[266,267] )[267,268] ,[268,269] name[270,274] ([274,275] num[275,276] ,[276,277] num[278,279] )[279,280] )[280,281] ;[281,282] name[283,286] .[286,287] name[287,291] ([291,292] name[292,298] ([298,299] num[299,300] ,[300,301] num[302,303] ,[303,304] num[305,306] )[306,307] ,[307,308] name[309,315] ([315,316] num[316,317] ,[317,318] num[319,320] ,[320,321] num[322,323] )[323,324] ,[324,325] name[326,332] ([332,333] num[333,334] ,[334,335] num[336,337] ,[337,338] num[339,340] )[340,341] ,[341,342] name[343,349] ([349,350] num[350,351] ,[351,352] num[353,354] ,[354,355] num[356,357] )[357,358] )[358,359] ;[359,360] name[361,368] .[368,369] name[369,372] ([372,373] name[373,376] .[376,377] name[377,381] ([381,382] )[382,383] )[383,384] ;[384,385] end=386
```

## parses: tree

```
Program[0,386] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,108]
    id: Identifier[23,27] name="pick"
    params[0]: Identifier[28,29] name="a"
    params[1]: Identifier[31,32] name="b"
    body: BlockStatement[34,108]
      body[0]: IfStatement[37,90]
        test: Identifier[41,42] name="a"
        consequent: IfStatement[46,90]
          test: Identifier[50,51] name="b"
          consequent: ReturnStatement[53,67]
            argument: Literal[60,66] value="both" raw="\"both\""
          alternate: ReturnStatement[75,90]
            argument: Literal[82,89] value="first" raw="\"first\""
      body[1]: ReturnStatement[92,106]
        argument: Literal[99,105] value="none" raw="\"none\""
  body[2]: FunctionDeclaration[109,236]
    id: Identifier[118,124] name="nested"
    params[0]: Identifier[125,126] name="a"
    params[1]: Identifier[128,129] name="b"
    params[2]: Identifier[131,132] name="c"
    body: BlockStatement[134,236]
      body[0]: IfStatement[137,203]
        test: Identifier[141,142] name="a"
        consequent: IfStatement[146,203]
          test: Identifier[150,151] name="b"
          consequent: ReturnStatement[153,162]
            argument: Literal[160,161] value=1 raw="1"
          alternate: IfStatement[170,203]
            test: Identifier[174,175] name="c"
            consequent: ReturnStatement[177,186]
              argument: Literal[184,185] value=2 raw="2"
            alternate: ReturnStatement[194,203]
              argument: Literal[201,202] value=3 raw="3"
      body[1]: ExpressionStatement[205,223]
        expression: CallExpression[205,222]
          callee: MemberExpression[205,213]
            object: Identifier[205,208] name="log"
            property: Identifier[209,213] name="push"
          arguments: Literal[214,221] value="after" raw="\"after\""
      body[2]: ReturnStatement[225,234]
        argument: Literal[232,233] value=4 raw="4"
  body[3]: ExpressionStatement[237,282]
    expression: CallExpression[237,281]
      callee: MemberExpression[237,245]
        object: Identifier[237,240] name="log"
        property: Identifier[241,245] name="push"
      arguments[0]: CallExpression[246,256]
        callee: Identifier[246,250] name="pick"
        arguments[0]: Literal[251,252] value=1 raw="1"
        arguments[1]: Literal[254,255] value=1 raw="1"
      arguments[1]: CallExpression[258,268]
        callee: Identifier[258,262] name="pick"
        arguments[0]: Literal[263,264] value=1 raw="1"
        arguments[1]: Literal[266,267] value=0 raw="0"
      arguments[2]: CallExpression[270,280]
        callee: Identifier[270,274] name="pick"
        arguments[0]: Literal[275,276] value=0 raw="0"
        arguments[1]: Literal[278,279] value=1 raw="1"
  body[4]: ExpressionStatement[283,360]
    expression: CallExpression[283,359]
      callee: MemberExpression[283,291]
        object: Identifier[283,286] name="log"
        property: Identifier[287,291] name="push"
      arguments[0]: CallExpression[292,307]
        callee: Identifier[292,298] name="nested"
        arguments[0]: Literal[299,300] value=1 raw="1"
        arguments[1]: Literal[302,303] value=1 raw="1"
        arguments[2]: Literal[305,306] value=0 raw="0"
      arguments[1]: CallExpression[309,324]
        callee: Identifier[309,315] name="nested"
        arguments[0]: Literal[316,317] value=1 raw="1"
        arguments[1]: Literal[319,320] value=0 raw="0"
        arguments[2]: Literal[322,323] value=1 raw="1"
      arguments[2]: CallExpression[326,341]
        callee: Identifier[326,332] name="nested"
        arguments[0]: Literal[333,334] value=1 raw="1"
        arguments[1]: Literal[336,337] value=0 raw="0"
        arguments[2]: Literal[339,340] value=0 raw="0"
      arguments[3]: CallExpression[343,358]
        callee: Identifier[343,349] name="nested"
        arguments[0]: Literal[350,351] value=0 raw="0"
        arguments[1]: Literal[353,354] value=0 raw="0"
        arguments[2]: Literal[356,357] value=0 raw="0"
  body[5]: ExpressionStatement[361,385]
    expression: CallExpression[361,384]
      callee: MemberExpression[361,372]
        object: Identifier[361,368] name="console"
        property: Identifier[369,372] name="log"
      arguments: CallExpression[373,383]
        callee: MemberExpression[373,381]
          object: Identifier[373,376] name="log"
          property: Identifier[377,381] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function pick(a, b) {
  if (a) if (b) return "both"; else return "first";
  return "none";
}
function nested(a, b, c) {
  if (a) if (b) return 1; else if (c) return 2; else return 3;
  log.push("after");
  return 4;
}
log.push(pick(1, 1), pick(1, 0), pick(0, 1));
log.push(nested(1, 1, 0), nested(1, 0, 1), nested(1, 0, 0), nested(0, 0, 0));
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function pick(a,b){if(a)if(b)return"both";else return"first";return"none"}function nested(a,b,c){if(a)if(b)return 1;else if(c)return 2;else return 3;log.push("after");return 4}log.push(pick(1,1),pick(1,0),pick(0,1));log.push(nested(1,1,0),nested(1,0,1),nested(1,0,0),nested(0,0,0));console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function pick(a,b){return a?b?"both":"first":"none"}function nested(a,b,c){return a?b?1:c?2:3:(log.push("after"),4)}log.push(pick(1,1),pick(1,0),pick(0,1)),log.push(nested(1,1,0),nested(1,0,1),nested(1,0,0),nested(0,0,0)),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function pick(a,b){return a?b?`both`:`first`:`none`}function nested(a,b,c){return a?b?1:c?2:3:(log.push(`after`),4)}log.push(pick(1,1),pick(1,0),pick(0,1)),log.push(nested(1,1,0),nested(1,0,1),nested(1,0,0),nested(0,0,0)),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function pick(a, b) {
	if (a)
		if (b) return "both";
		else return "first";
	return "none";
}
function nested(a, b, c) {
	if (a)
		if (b) return 1;
		else if (c) return 2;
		else return 3;
	log.push("after");
	return 4;
}
log.push(pick(1, 1), pick(1, 0), pick(0, 1));
log.push(nested(1, 1, 0), nested(1, 0, 1), nested(1, 0, 0), nested(0, 0, 0));
console.log(log.join());

```
