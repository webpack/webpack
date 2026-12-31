## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] [[12,13] ][13,14] ;[14,15] const[16,21] name[22,26] =[27,28] ([29,30] name[30,35] )[35,36] =>[37,39] name[40,43] .[43,44] name[44,48] ([48,49] name[49,54] )[54,55] ;[55,56] function[57,65] name[66,74] ([74,75] name[75,80] )[80,81] {[82,83] name[85,89] ([89,90] string[90,98|91,97]="before" )[98,99] ;[99,100] return[102,108] ;[108,109] switch[111,117] ([118,119] name[119,124] )[124,125] {[126,127] case[130,134] num[135,136] :[136,137] default[140,147] :[147,148] name[152,156] ([156,157] string[157,171|158,170]="after return" )[171,172] ;[172,173] }[175,176] }[177,178] function[179,187] name[188,194] ([194,195] name[195,200] )[200,201] {[202,203] for[205,208] ([209,210] ;[210,211] ;[211,212] )[212,213] {[214,215] name[218,222] ([222,223] string[223,229|224,228]="loop" )[229,230] ;[230,231] break[234,239] ;[239,240] switch[243,249] ([250,251] name[251,256] )[256,257] {[258,259] case[263,267] num[268,269] :[269,270] default[274,281] :[281,282] name[287,291] ([291,292] string[292,305|293,304]="after break" )[305,306] ;[306,307] }[310,311] }[313,314] }[315,316] function[317,325] name[326,332] ([332,333] name[333,338] )[338,339] {[340,341] throw[343,348] name[349,354] ;[354,355] switch[357,363] ([364,365] name[365,370] )[370,371] {[372,373] case[376,380] num[381,382] :[382,383] default[386,393] :[393,394] name[398,402] ([402,403] string[403,416|404,415]="after throw" )[416,417] ;[417,418] }[420,421] }[422,423] name[424,432] ([432,433] num[433,434] )[434,435] ;[435,436] name[437,443] ([443,444] num[444,445] )[445,446] ;[446,447] try[448,451] {[452,453] name[455,461] ([461,462] num[462,463] )[463,464] ;[464,465] }[466,467] catch[468,473] ([474,475] name[475,480] )[480,481] {[482,483] name[485,489] ([489,490] name[490,495] )[495,496] ;[496,497] }[498,499] name[500,507] .[507,508] name[508,511] ([511,512] name[512,515] .[515,516] name[516,520] ([520,521] )[521,522] )[522,523] ;[523,524] end=525
```

## parses: tree

```
Program[0,525] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="log"
      init: ArrayExpression[12,14]
  body[1]: VariableDeclaration[16,56] kind="const"
    declarations: VariableDeclarator[22,55]
      id: Identifier[22,26] name="call"
      init: ArrowFunctionExpression[29,55] expression
        params: Identifier[30,35] name="value"
        body: CallExpression[40,55]
          callee: MemberExpression[40,48]
            object: Identifier[40,43] name="log"
            property: Identifier[44,48] name="push"
          arguments: Identifier[49,54] name="value"
  body[2]: FunctionDeclaration[57,178]
    id: Identifier[66,74] name="returned"
    params: Identifier[75,80] name="value"
    body: BlockStatement[82,178]
      body[0]: ExpressionStatement[85,100]
        expression: CallExpression[85,99]
          callee: Identifier[85,89] name="call"
          arguments: Literal[90,98] value="before" raw="\"before\""
      body[1]: ReturnStatement[102,109]
      body[2]: SwitchStatement[111,176]
        discriminant: Identifier[119,124] name="value"
        cases[0]: SwitchCase[130,137]
          test: Literal[135,136] value=1 raw="1"
        cases[1]: SwitchCase[140,173]
          consequent: ExpressionStatement[152,173]
            expression: CallExpression[152,172]
              callee: Identifier[152,156] name="call"
              arguments: Literal[157,171] value="after return" raw="\"after return\""
  body[3]: FunctionDeclaration[179,316]
    id: Identifier[188,194] name="broken"
    params: Identifier[195,200] name="value"
    body: BlockStatement[202,316]
      body: ForStatement[205,314]
        body: BlockStatement[214,314]
          body[0]: ExpressionStatement[218,231]
            expression: CallExpression[218,230]
              callee: Identifier[218,222] name="call"
              arguments: Literal[223,229] value="loop" raw="\"loop\""
          body[1]: BreakStatement[234,240]
          body[2]: SwitchStatement[243,311]
            discriminant: Identifier[251,256] name="value"
            cases[0]: SwitchCase[263,270]
              test: Literal[268,269] value=1 raw="1"
            cases[1]: SwitchCase[274,307]
              consequent: ExpressionStatement[287,307]
                expression: CallExpression[287,306]
                  callee: Identifier[287,291] name="call"
                  arguments: Literal[292,305] value="after break" raw="\"after break\""
  body[4]: FunctionDeclaration[317,423]
    id: Identifier[326,332] name="thrown"
    params: Identifier[333,338] name="value"
    body: BlockStatement[340,423]
      body[0]: ThrowStatement[343,355]
        argument: Identifier[349,354] name="value"
      body[1]: SwitchStatement[357,421]
        discriminant: Identifier[365,370] name="value"
        cases[0]: SwitchCase[376,383]
          test: Literal[381,382] value=1 raw="1"
        cases[1]: SwitchCase[386,418]
          consequent: ExpressionStatement[398,418]
            expression: CallExpression[398,417]
              callee: Identifier[398,402] name="call"
              arguments: Literal[403,416] value="after throw" raw="\"after throw\""
  body[5]: ExpressionStatement[424,436]
    expression: CallExpression[424,435]
      callee: Identifier[424,432] name="returned"
      arguments: Literal[433,434] value=1 raw="1"
  body[6]: ExpressionStatement[437,447]
    expression: CallExpression[437,446]
      callee: Identifier[437,443] name="broken"
      arguments: Literal[444,445] value=2 raw="2"
  body[7]: TryStatement[448,499]
    block: BlockStatement[452,467]
      body: ExpressionStatement[455,465]
        expression: CallExpression[455,464]
          callee: Identifier[455,461] name="thrown"
          arguments: Literal[462,463] value=3 raw="3"
    handler: CatchClause[468,499]
      param: Identifier[475,480] name="error"
      body: BlockStatement[482,499]
        body: ExpressionStatement[485,497]
          expression: CallExpression[485,496]
            callee: Identifier[485,489] name="call"
            arguments: Identifier[490,495] name="error"
  body[8]: ExpressionStatement[500,524]
    expression: CallExpression[500,523]
      callee: MemberExpression[500,511]
        object: Identifier[500,507] name="console"
        property: Identifier[508,511] name="log"
      arguments: CallExpression[512,522]
        callee: MemberExpression[512,520]
          object: Identifier[512,515] name="log"
          property: Identifier[516,520] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const call = (value) => log.push(value);
function returned(value) {
  call("before");
  return;
  switch (value) {
    case 1:
    default:
      call("after return");
  }
}
function broken(value) {
  for (;;) {
    call("loop");
    break;
    switch (value) {
      case 1:
      default:
        call("after break");
    }
  }
}
function thrown(value) {
  throw value;
  switch (value) {
    case 1:
    default:
      call("after throw");
  }
}
returned(1);
broken(2);
try {
  thrown(3);
} catch (error) {
  call(error);
}
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];const call=value=>log.push(value);function returned(value){call("before");return;switch(value){case 1:default:call("after return")}}function broken(value){for(;;){call("loop");break;switch(value){case 1:default:call("after break")}}}function thrown(value){throw value;switch(value){case 1:default:call("after throw")}}returned(1);broken(2);try{thrown(3)}catch(error){call(error)}console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[],call=value=>log.push(value);function returned(value){call("before")}function broken(value){for(;;){call("loop");break}}function thrown(value){throw value}returned(1),broken(2);try{thrown(3)}catch(error){call(error)}console.log(log.join());
```

## prints {"mode":"copy"}: code

```
const log = [];
const call = (value) => log.push(value);
function returned(value) {
	call("before");
	return;
	switch (value) {
		case 1:
		default:
			call("after return");
	}
}
function broken(value) {
	for (;;) {
		call("loop");
		break;
		switch (value) {
			case 1:
			default:
				call("after break");
		}
	}
}
function thrown(value) {
	throw value;
	switch (value) {
		case 1:
		default:
			call("after throw");
	}
}
returned(1);
broken(2);
try {
	thrown(3);
} catch (error) {
	call(error);
}
console.log(log.join());

```
