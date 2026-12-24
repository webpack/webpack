## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,29] ([29,30] name[30,35] ,[35,36] name[37,42] )[42,43] {[44,45] if[47,49] ([50,51] name[51,56] )[56,57] {[58,59] if[62,64] ([65,66] true[66,70] )[70,71] {[72,73] if[77,79] ([80,81] name[81,86] )[86,87] name[88,91] .[91,92] name[92,96] ([96,97] string[97,101|98,100]="in" )[101,102] ;[102,103] else[107,111] return[112,118] string[119,125|120,124]="exit" ;[125,126] }[129,130] }[132,133] return[135,141] string[142,147|143,146]="end" ;[147,148] }[149,150] function[151,159] name[160,166] ([166,167] name[167,172] ,[172,173] name[174,179] )[179,180] {[181,182] while[184,189] ([190,191] name[191,196] ++/--[196,198] )[198,199] {[200,201] if[204,206] ([207,208] num[208,209] )[209,210] {[211,212] if[216,218] ([219,220] name[220,225] )[225,226] name[227,230] .[230,231] name[231,235] ([235,236] string[236,242|237,241]="loop" )[242,243] ;[243,244] else[248,252] return[253,259] string[260,266|261,265]="exit" ;[266,267] }[270,271] }[273,274] return[276,282] string[283,288|284,287]="end" ;[288,289] }[290,291] function[292,300] name[301,310] ([310,311] name[311,316] ,[316,317] name[318,323] )[323,324] {[325,326] if[328,330] ([331,332] name[332,337] )[337,338] {[339,340] if[343,345] ([346,347] !/~[347,348] num[348,349] )[349,350] {[351,352] if[356,358] ([359,360] name[360,365] )[365,366] name[367,370] .[370,371] name[371,375] ([375,376] string[376,383|377,382]="first" )[383,384] ;[384,385] else[389,393] return[394,400] string[401,407|402,406]="exit" ;[407,408] }[411,412] }[414,415] else[416,420] name[421,424] .[424,425] name[425,429] ([429,430] string[430,436|431,435]="else" )[436,437] ;[437,438] return[440,446] string[447,452|448,451]="end" ;[452,453] }[454,455] name[456,463] .[463,464] name[464,467] ([467,468] name[470,476] ([476,477] num[477,478] ,[478,479] num[480,481] )[481,482] ,[482,483] name[485,491] ([491,492] num[492,493] ,[493,494] num[495,496] )[496,497] ,[497,498] name[500,506] ([506,507] num[507,508] ,[508,509] num[510,511] )[511,512] ,[512,513] name[515,521] ([521,522] num[522,523] ,[523,524] num[525,526] )[526,527] ,[527,528] name[530,536] ([536,537] num[537,538] ,[538,539] num[540,541] )[541,542] ,[542,543] name[545,551] ([551,552] num[552,553] ,[553,554] num[555,556] )[556,557] ,[557,558] name[560,569] ([569,570] num[570,571] ,[571,572] num[573,574] )[574,575] ,[575,576] name[578,587] ([587,588] num[588,589] ,[589,590] num[591,592] )[592,593] ,[593,594] name[596,605] ([605,606] num[606,607] ,[607,608] num[609,610] )[610,611] ,[611,612] name[614,617] .[617,618] name[618,622] ([622,623] )[623,624] )[625,626] ;[626,627] end=628
```

## parses: tree

```
Program[0,628] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,150]
    id: Identifier[23,29] name="nested"
    params[0]: Identifier[30,35] name="outer"
    params[1]: Identifier[37,42] name="inner"
    body: BlockStatement[44,150]
      body[0]: IfStatement[47,133]
        test: Identifier[51,56] name="outer"
        consequent: BlockStatement[58,133]
          body: IfStatement[62,130]
            test: Literal[66,70] value=true raw="true"
            consequent: BlockStatement[72,130]
              body: IfStatement[77,126]
                test: Identifier[81,86] name="inner"
                consequent: ExpressionStatement[88,103]
                  expression: CallExpression[88,102]
                    callee: MemberExpression[88,96]
                      object: Identifier[88,91] name="log"
                      property: Identifier[92,96] name="push"
                    arguments: Literal[97,101] value="in" raw="\"in\""
                alternate: ReturnStatement[112,126]
                  argument: Literal[119,125] value="exit" raw="\"exit\""
      body[1]: ReturnStatement[135,148]
        argument: Literal[142,147] value="end" raw="\"end\""
  body[2]: FunctionDeclaration[151,291]
    id: Identifier[160,166] name="looped"
    params[0]: Identifier[167,172] name="count"
    params[1]: Identifier[174,179] name="inner"
    body: BlockStatement[181,291]
      body[0]: WhileStatement[184,274]
        test: UpdateExpression[191,198] operator="--"
          argument: Identifier[191,196] name="count"
        body: BlockStatement[200,274]
          body: IfStatement[204,271]
            test: Literal[208,209] value=1 raw="1"
            consequent: BlockStatement[211,271]
              body: IfStatement[216,267]
                test: Identifier[220,225] name="inner"
                consequent: ExpressionStatement[227,244]
                  expression: CallExpression[227,243]
                    callee: MemberExpression[227,235]
                      object: Identifier[227,230] name="log"
                      property: Identifier[231,235] name="push"
                    arguments: Literal[236,242] value="loop" raw="\"loop\""
                alternate: ReturnStatement[253,267]
                  argument: Literal[260,266] value="exit" raw="\"exit\""
      body[1]: ReturnStatement[276,289]
        argument: Literal[283,288] value="end" raw="\"end\""
  body[3]: FunctionDeclaration[292,455]
    id: Identifier[301,310] name="otherwise"
    params[0]: Identifier[311,316] name="outer"
    params[1]: Identifier[318,323] name="inner"
    body: BlockStatement[325,455]
      body[0]: IfStatement[328,438]
        test: Identifier[332,337] name="outer"
        consequent: BlockStatement[339,415]
          body: IfStatement[343,412]
            test: UnaryExpression[347,349] prefix operator="!"
              argument: Literal[348,349] value=0 raw="0"
            consequent: BlockStatement[351,412]
              body: IfStatement[356,408]
                test: Identifier[360,365] name="inner"
                consequent: ExpressionStatement[367,385]
                  expression: CallExpression[367,384]
                    callee: MemberExpression[367,375]
                      object: Identifier[367,370] name="log"
                      property: Identifier[371,375] name="push"
                    arguments: Literal[376,383] value="first" raw="\"first\""
                alternate: ReturnStatement[394,408]
                  argument: Literal[401,407] value="exit" raw="\"exit\""
        alternate: ExpressionStatement[421,438]
          expression: CallExpression[421,437]
            callee: MemberExpression[421,429]
              object: Identifier[421,424] name="log"
              property: Identifier[425,429] name="push"
            arguments: Literal[430,436] value="else" raw="\"else\""
      body[1]: ReturnStatement[440,453]
        argument: Literal[447,452] value="end" raw="\"end\""
  body[4]: ExpressionStatement[456,627]
    expression: CallExpression[456,626]
      callee: MemberExpression[456,467]
        object: Identifier[456,463] name="console"
        property: Identifier[464,467] name="log"
      arguments[0]: CallExpression[470,482]
        callee: Identifier[470,476] name="nested"
        arguments[0]: Literal[477,478] value=0 raw="0"
        arguments[1]: Literal[480,481] value=1 raw="1"
      arguments[1]: CallExpression[485,497]
        callee: Identifier[485,491] name="nested"
        arguments[0]: Literal[492,493] value=1 raw="1"
        arguments[1]: Literal[495,496] value=1 raw="1"
      arguments[2]: CallExpression[500,512]
        callee: Identifier[500,506] name="nested"
        arguments[0]: Literal[507,508] value=1 raw="1"
        arguments[1]: Literal[510,511] value=0 raw="0"
      arguments[3]: CallExpression[515,527]
        callee: Identifier[515,521] name="looped"
        arguments[0]: Literal[522,523] value=0 raw="0"
        arguments[1]: Literal[525,526] value=0 raw="0"
      arguments[4]: CallExpression[530,542]
        callee: Identifier[530,536] name="looped"
        arguments[0]: Literal[537,538] value=2 raw="2"
        arguments[1]: Literal[540,541] value=1 raw="1"
      arguments[5]: CallExpression[545,557]
        callee: Identifier[545,551] name="looped"
        arguments[0]: Literal[552,553] value=1 raw="1"
        arguments[1]: Literal[555,556] value=0 raw="0"
      arguments[6]: CallExpression[560,575]
        callee: Identifier[560,569] name="otherwise"
        arguments[0]: Literal[570,571] value=0 raw="0"
        arguments[1]: Literal[573,574] value=0 raw="0"
      arguments[7]: CallExpression[578,593]
        callee: Identifier[578,587] name="otherwise"
        arguments[0]: Literal[588,589] value=1 raw="1"
        arguments[1]: Literal[591,592] value=1 raw="1"
      arguments[8]: CallExpression[596,611]
        callee: Identifier[596,605] name="otherwise"
        arguments[0]: Literal[606,607] value=1 raw="1"
        arguments[1]: Literal[609,610] value=0 raw="0"
      arguments[9]: CallExpression[614,624]
        callee: MemberExpression[614,622]
          object: Identifier[614,617] name="log"
          property: Identifier[618,622] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function nested(outer, inner) {
  if (outer) {
    if (true) {
      if (inner) log.push("in"); else return "exit";
    }
  }
  return "end";
}
function looped(count, inner) {
  while (count--) {
    if (1) {
      if (inner) log.push("loop"); else return "exit";
    }
  }
  return "end";
}
function otherwise(outer, inner) {
  if (outer) {
    if (!0) {
      if (inner) log.push("first"); else return "exit";
    }
  } else log.push("else");
  return "end";
}
console.log(
  nested(0, 1),
  nested(1, 1),
  nested(1, 0),
  looped(0, 0),
  looped(2, 1),
  looped(1, 0),
  otherwise(0, 0),
  otherwise(1, 1),
  otherwise(1, 0),
  log.join()
);
```

## prints {"mode":"minify"}: code

```
var log=[];function nested(outer,inner){if(outer){if(true){if(inner)log.push("in");else return"exit"}}return"end"}function looped(count,inner){while(count--){if(1){if(inner)log.push("loop");else return"exit"}}return"end"}function otherwise(outer,inner){if(outer){if(!0){if(inner)log.push("first");else return"exit"}}else log.push("else");return"end"}console.log(nested(0,1),nested(1,1),nested(1,0),looped(0,0),looped(2,1),looped(1,0),otherwise(0,0),otherwise(1,1),otherwise(1,0),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function nested(e,n){if(e){if(!n)return"exit";log.push("in")}return"end"}function looped(e,n){for(;e--;){if(!n)return"exit";log.push("loop")}return"end"}function otherwise(e,n){if(e){if(!n)return"exit";log.push("first")}else log.push("else");return"end"}console.log(nested(0,1),nested(1,1),nested(1,0),looped(0,0),looped(2,1),looped(1,0),otherwise(0,0),otherwise(1,1),otherwise(1,0),log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function nested(outer,inner){if(outer){if(!inner)return"exit";log.push("in")}return"end"}function looped(count,inner){for(;count--;){if(!inner)return"exit";log.push("loop")}return"end"}function otherwise(outer,inner){if(outer){if(!inner)return"exit";log.push("first")}else log.push("else");return"end"}console.log(nested(0,1),nested(1,1),nested(1,0),looped(0,0),looped(2,1),looped(1,0),otherwise(0,0),otherwise(1,1),otherwise(1,0),log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function nested(outer, inner) {
	if (outer) {
		if (true) {
			if (inner) log.push("in");
			else return "exit";
		}
	}
	return "end";
}
function looped(count, inner) {
	while (count--) {
		if (1) {
			if (inner) log.push("loop");
			else return "exit";
		}
	}
	return "end";
}
function otherwise(outer, inner) {
	if (outer) {
		if (!0) {
			if (inner) log.push("first");
			else return "exit";
		}
	} else log.push("else");
	return "end";
}
console.log(
	nested(0, 1),
	nested(1, 1),
	nested(1, 0),
	looped(0, 0),
	looped(2, 1),
	looped(1, 0),
	otherwise(0, 0),
	otherwise(1, 1),
	otherwise(1, 0),
	log.join()
);

```
