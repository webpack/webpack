## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,33] )[33,34] {[35,36] name[38,41] .[41,42] name[42,46] ([46,47] name[47,52] )[52,53] ;[53,54] return[56,62] name[63,68] ;[68,69] }[70,71] function[72,80] name[81,85] ([85,86] name[86,90] ,[90,91] name[92,97] )[97,98] {[99,100] if[102,104] ([105,106] name[106,110] ([110,111] name[111,115] )[115,116] )[116,117] name[118,122] ([122,123] string[123,128|124,127]="yes" )[128,129] ;[129,130] else[132,136] if[137,139] ([140,141] name[141,145] ([145,146] name[146,151] )[151,152] )[152,153] for[154,157] ([158,159] ;[159,160] ;[160,161] )[161,162] break[163,168] ;[168,169] }[170,171] function[172,180] name[181,190] ([190,191] name[191,195] ,[195,196] name[197,202] )[202,203] {[204,205] if[207,209] ([210,211] name[211,215] ([215,216] name[216,220] )[220,221] )[221,222] name[223,227] ([227,228] string[228,233|229,232]="yes" )[233,234] ;[234,235] else[237,241] if[242,244] ([245,246] ([246,247] name[247,251] ([251,252] name[252,257] )[257,258] ,[258,259] name[260,264] ([264,265] string[265,272|266,271]="again" )[272,273] )[273,274] )[274,275] {[276,277] }[279,280] }[281,282] function[283,291] name[292,298] ([298,299] name[299,303] ,[303,304] name[305,310] )[310,311] {[312,313] if[315,317] ([318,319] name[319,323] ([323,324] name[324,328] )[328,329] )[329,330] {[331,332] if[335,337] ([338,339] name[339,343] ([343,344] name[344,349] )[349,350] )[350,351] ;[351,352] }[354,355] else[356,360] name[361,365] ([365,366] string[366,370|367,369]="no" )[370,371] ;[371,372] }[373,374] name[375,379] ([379,380] num[380,381] ,[381,382] num[383,384] )[384,385] ;[385,386] name[387,391] ([391,392] num[392,393] ,[393,394] num[395,396] )[396,397] ;[397,398] name[399,408] ([408,409] num[409,410] ,[410,411] num[412,413] )[413,414] ;[414,415] name[416,422] ([422,423] num[423,424] ,[424,425] num[426,427] )[427,428] ;[428,429] name[430,436] ([436,437] num[437,438] ,[438,439] num[440,441] )[441,442] ;[442,443] name[444,451] .[451,452] name[452,455] ([455,456] name[456,459] .[459,460] name[460,464] ([464,465] )[465,466] )[466,467] ;[467,468] end=469
```

## parses: tree

```
Program[0,469] sourceType="module"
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
  body[2]: FunctionDeclaration[72,171]
    id: Identifier[81,85] name="pick"
    params[0]: Identifier[86,90] name="flag"
    params[1]: Identifier[92,97] name="other"
    body: BlockStatement[99,171]
      body: IfStatement[102,169]
        test: CallExpression[106,116]
          callee: Identifier[106,110] name="note"
          arguments: Identifier[111,115] name="flag"
        consequent: ExpressionStatement[118,130]
          expression: CallExpression[118,129]
            callee: Identifier[118,122] name="note"
            arguments: Literal[123,128] value="yes" raw="\"yes\""
        alternate: IfStatement[137,169]
          test: CallExpression[141,152]
            callee: Identifier[141,145] name="note"
            arguments: Identifier[146,151] name="other"
          consequent: ForStatement[154,169]
            body: BreakStatement[163,169]
  body[3]: FunctionDeclaration[172,282]
    id: Identifier[181,190] name="pickBlock"
    params[0]: Identifier[191,195] name="flag"
    params[1]: Identifier[197,202] name="other"
    body: BlockStatement[204,282]
      body: IfStatement[207,280]
        test: CallExpression[211,221]
          callee: Identifier[211,215] name="note"
          arguments: Identifier[216,220] name="flag"
        consequent: ExpressionStatement[223,235]
          expression: CallExpression[223,234]
            callee: Identifier[223,227] name="note"
            arguments: Literal[228,233] value="yes" raw="\"yes\""
        alternate: IfStatement[242,280]
          test: SequenceExpression[247,273]
            expressions[0]: CallExpression[247,258]
              callee: Identifier[247,251] name="note"
              arguments: Identifier[252,257] name="other"
            expressions[1]: CallExpression[260,273]
              callee: Identifier[260,264] name="note"
              arguments: Literal[265,272] value="again" raw="\"again\""
          consequent: BlockStatement[276,280]
  body[4]: FunctionDeclaration[283,374]
    id: Identifier[292,298] name="nested"
    params[0]: Identifier[299,303] name="flag"
    params[1]: Identifier[305,310] name="other"
    body: BlockStatement[312,374]
      body: IfStatement[315,372]
        test: CallExpression[319,329]
          callee: Identifier[319,323] name="note"
          arguments: Identifier[324,328] name="flag"
        consequent: BlockStatement[331,355]
          body: IfStatement[335,352]
            test: CallExpression[339,350]
              callee: Identifier[339,343] name="note"
              arguments: Identifier[344,349] name="other"
            consequent: EmptyStatement[351,352]
        alternate: ExpressionStatement[361,372]
          expression: CallExpression[361,371]
            callee: Identifier[361,365] name="note"
            arguments: Literal[366,370] value="no" raw="\"no\""
  body[5]: ExpressionStatement[375,386]
    expression: CallExpression[375,385]
      callee: Identifier[375,379] name="pick"
      arguments[0]: Literal[380,381] value=0 raw="0"
      arguments[1]: Literal[383,384] value=1 raw="1"
  body[6]: ExpressionStatement[387,398]
    expression: CallExpression[387,397]
      callee: Identifier[387,391] name="pick"
      arguments[0]: Literal[392,393] value=1 raw="1"
      arguments[1]: Literal[395,396] value=0 raw="0"
  body[7]: ExpressionStatement[399,415]
    expression: CallExpression[399,414]
      callee: Identifier[399,408] name="pickBlock"
      arguments[0]: Literal[409,410] value=0 raw="0"
      arguments[1]: Literal[412,413] value=2 raw="2"
  body[8]: ExpressionStatement[416,429]
    expression: CallExpression[416,428]
      callee: Identifier[416,422] name="nested"
      arguments[0]: Literal[423,424] value=1 raw="1"
      arguments[1]: Literal[426,427] value=3 raw="3"
  body[9]: ExpressionStatement[430,443]
    expression: CallExpression[430,442]
      callee: Identifier[430,436] name="nested"
      arguments[0]: Literal[437,438] value=0 raw="0"
      arguments[1]: Literal[440,441] value=4 raw="4"
  body[10]: ExpressionStatement[444,468]
    expression: CallExpression[444,467]
      callee: MemberExpression[444,455]
        object: Identifier[444,451] name="console"
        property: Identifier[452,455] name="log"
      arguments: CallExpression[456,466]
        callee: MemberExpression[456,464]
          object: Identifier[456,459] name="log"
          property: Identifier[460,464] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function note(value) {
  log.push(value);
  return value;
}
function pick(flag, other) {
  if (note(flag)) note("yes"); else if (note(other)) for (;;) break;
}
function pickBlock(flag, other) {
  if (note(flag)) note("yes"); else if (note(other), note("again")) {}
}
function nested(flag, other) {
  if (note(flag)) {
    if (note(other)) ;
  } else note("no");
}
pick(0, 1);
pick(1, 0);
pickBlock(0, 2);
nested(1, 3);
nested(0, 4);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function note(value){log.push(value);return value}function pick(flag,other){if(note(flag))note("yes");else if(note(other))for(;;)break}function pickBlock(flag,other){if(note(flag))note("yes");else if(note(other),note("again")){}}function nested(flag,other){if(note(flag)){if(note(other));}else note("no")}pick(0,1);pick(1,0);pickBlock(0,2);nested(1,3);nested(0,4);console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function note(value){return log.push(value),value}function pick(flag,other){note(flag)?note("yes"):note(other)}function nested(flag,other){note(flag)?note(other):note("no")}pick(0,1),pick(1,0),note(0)?note("yes"):(note(2),note("again")),nested(1,3),nested(0,4),console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function note(value){return log.push(value),value}function pick(flag,other){note(flag)?note("yes"):note(other)}function pickBlock(flag,other){note(flag)?note("yes"):(note(other),note("again"))}function nested(flag,other){note(flag)?note(other):note("no")}pick(0,1),pick(1,0),pickBlock(0,2),nested(1,3),nested(0,4),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function note(value) {
	log.push(value);
	return value;
}
function pick(flag, other) {
	if (note(flag)) note("yes");
	else if (note(other)) for (;;) break;
}
function pickBlock(flag, other) {
	if (note(flag)) note("yes");
	else if ((note(other), note("again"))) {
	}
}
function nested(flag, other) {
	if (note(flag)) {
		if (note(other));
	} else note("no");
}
pick(0, 1);
pick(1, 0);
pickBlock(0, 2);
nested(1, 3);
nested(0, 4);
console.log(log.join());

```
