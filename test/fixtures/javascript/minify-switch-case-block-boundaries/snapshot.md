## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[14,22] name[23,30] ([30,31] name[31,36] )[36,37] {[38,39] switch[41,47] ([48,49] name[49,54] )[54,55] {[56,57] case[60,64] num[65,66] :[66,67] {[68,69] name[73,76] name[77,82] =[83,84] string[85,92|86,91]="inner" ;[92,93] name[97,104] .[104,105] name[105,108] ([108,109] name[109,114] )[114,115] ;[115,116] break[120,125] ;[125,126] }[129,130] default[133,140] :[140,141] {[142,143] name[147,154] .[154,155] name[155,158] ([158,159] string[159,166|160,165]="outer" )[166,167] ;[167,168] break[172,177] ;[177,178] }[181,182] }[184,185] }[186,187] function[188,196] name[197,203] ([203,204] name[204,209] )[209,210] {[211,212] switch[214,220] ([221,222] name[222,227] )[227,228] {[229,230] default[233,240] :[240,241] {[242,243] {[243,244] name[248,255] .[255,256] name[256,259] ([259,260] string[260,276|261,275]="nested default" )[276,277] ;[277,278] break[282,287] ;[287,288] }[291,292] }[292,293] case[296,300] num[301,302] :[302,303] {[304,305] {[305,306] name[310,317] .[317,318] name[318,321] ([321,322] string[322,334|323,333]="nested one" )[334,335] ;[335,336] break[340,345] ;[345,346] }[349,350] }[350,351] }[353,354] }[355,356] function[357,365] name[366,372] ([372,373] name[373,378] )[378,379] {[380,381] switch[383,389] ([390,391] name[391,396] )[396,397] {[398,399] case[402,406] num[407,408] :[408,409] {[410,411] for[415,418] ([419,420] var[420,423] name[424,425] =[426,427] num[428,429] ;[429,430] name[431,432] </>/<=/>=[433,434] num[435,436] ;[436,437] name[438,439] ++/--[439,441] )[441,442] {[443,444] name[449,456] .[456,457] name[457,460] ([460,461] name[461,462] )[462,463] ;[463,464] break[469,474] ;[474,475] }[479,480] name[484,491] .[491,492] name[492,495] ([495,496] string[496,508|497,507]="after loop" )[508,509] ;[509,510] break[514,519] ;[519,520] }[523,524] default[527,534] :[534,535] {[536,537] name[541,548] .[548,549] name[549,552] ([552,553] string[553,569|554,568]="target default" )[569,570] ;[570,571] break[575,580] ;[580,581] }[584,585] }[587,588] }[589,590] this[591,595] .[595,596] name[596,603] =[604,605] name[606,613] ;[613,614] this[615,619] .[619,620] name[620,626] =[627,628] name[629,635] ;[635,636] this[637,641] .[641,642] name[642,648] =[649,650] name[651,657] ;[657,658] name[659,666] ([666,667] num[667,668] )[668,669] ;[669,670] name[671,678] ([678,679] num[679,680] )[680,681] ;[681,682] name[683,689] ([689,690] num[690,691] )[691,692] ;[692,693] name[694,700] ([700,701] num[701,702] )[702,703] ;[703,704] name[705,711] ([711,712] num[712,713] )[713,714] ;[714,715] name[716,722] ([722,723] num[723,724] )[724,725] ;[725,726] end=727
```

## parses: tree

```
Program[0,727] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: FunctionDeclaration[14,187]
    id: Identifier[23,30] name="lexical"
    params: Identifier[31,36] name="value"
    body: BlockStatement[38,187]
      body: SwitchStatement[41,185]
        discriminant: Identifier[49,54] name="value"
        cases[0]: SwitchCase[60,130]
          test: Literal[65,66] value=1 raw="1"
          consequent: BlockStatement[68,130]
            body[0]: VariableDeclaration[73,93] kind="let"
              declarations: VariableDeclarator[77,92]
                id: Identifier[77,82] name="local"
                init: Literal[85,92] value="inner" raw="\"inner\""
            body[1]: ExpressionStatement[97,116]
              expression: CallExpression[97,115]
                callee: MemberExpression[97,108]
                  object: Identifier[97,104] name="console"
                  property: Identifier[105,108] name="log"
                arguments: Identifier[109,114] name="local"
            body[2]: BreakStatement[120,126]
        cases[1]: SwitchCase[133,182]
          consequent: BlockStatement[142,182]
            body[0]: ExpressionStatement[147,168]
              expression: CallExpression[147,167]
                callee: MemberExpression[147,158]
                  object: Identifier[147,154] name="console"
                  property: Identifier[155,158] name="log"
                arguments: Literal[159,166] value="outer" raw="\"outer\""
            body[1]: BreakStatement[172,178]
  body[2]: FunctionDeclaration[188,356]
    id: Identifier[197,203] name="nested"
    params: Identifier[204,209] name="value"
    body: BlockStatement[211,356]
      body: SwitchStatement[214,354]
        discriminant: Identifier[222,227] name="value"
        cases[0]: SwitchCase[233,293]
          consequent: BlockStatement[242,293]
            body: BlockStatement[243,292]
              body[0]: ExpressionStatement[248,278]
                expression: CallExpression[248,277]
                  callee: MemberExpression[248,259]
                    object: Identifier[248,255] name="console"
                    property: Identifier[256,259] name="log"
                  arguments: Literal[260,276] value="nested default" raw="\"nested default\""
              body[1]: BreakStatement[282,288]
        cases[1]: SwitchCase[296,351]
          test: Literal[301,302] value=1 raw="1"
          consequent: BlockStatement[304,351]
            body: BlockStatement[305,350]
              body[0]: ExpressionStatement[310,336]
                expression: CallExpression[310,335]
                  callee: MemberExpression[310,321]
                    object: Identifier[310,317] name="console"
                    property: Identifier[318,321] name="log"
                  arguments: Literal[322,334] value="nested one" raw="\"nested one\""
              body[1]: BreakStatement[340,346]
  body[3]: FunctionDeclaration[357,590]
    id: Identifier[366,372] name="target"
    params: Identifier[373,378] name="value"
    body: BlockStatement[380,590]
      body: SwitchStatement[383,588]
        discriminant: Identifier[391,396] name="value"
        cases[0]: SwitchCase[402,524]
          test: Literal[407,408] value=1 raw="1"
          consequent: BlockStatement[410,524]
            body[0]: ForStatement[415,480]
              init: VariableDeclaration[420,429] kind="var"
                declarations: VariableDeclarator[424,429]
                  id: Identifier[424,425] name="i"
                  init: Literal[428,429] value=0 raw="0"
              test: BinaryExpression[431,436] operator="<"
                left: Identifier[431,432] name="i"
                right: Literal[435,436] value=2 raw="2"
              update: UpdateExpression[438,441] operator="++"
                argument: Identifier[438,439] name="i"
              body: BlockStatement[443,480]
                body[0]: ExpressionStatement[449,464]
                  expression: CallExpression[449,463]
                    callee: MemberExpression[449,460]
                      object: Identifier[449,456] name="console"
                      property: Identifier[457,460] name="log"
                    arguments: Identifier[461,462] name="i"
                body[1]: BreakStatement[469,475]
            body[1]: ExpressionStatement[484,510]
              expression: CallExpression[484,509]
                callee: MemberExpression[484,495]
                  object: Identifier[484,491] name="console"
                  property: Identifier[492,495] name="log"
                arguments: Literal[496,508] value="after loop" raw="\"after loop\""
            body[2]: BreakStatement[514,520]
        cases[1]: SwitchCase[527,585]
          consequent: BlockStatement[536,585]
            body[0]: ExpressionStatement[541,571]
              expression: CallExpression[541,570]
                callee: MemberExpression[541,552]
                  object: Identifier[541,548] name="console"
                  property: Identifier[549,552] name="log"
                arguments: Literal[553,569] value="target default" raw="\"target default\""
            body[1]: BreakStatement[575,581]
  body[4]: ExpressionStatement[591,614]
    expression: AssignmentExpression[591,613] operator="="
      left: MemberExpression[591,603]
        object: ThisExpression[591,595]
        property: Identifier[596,603] name="lexical"
      right: Identifier[606,613] name="lexical"
  body[5]: ExpressionStatement[615,636]
    expression: AssignmentExpression[615,635] operator="="
      left: MemberExpression[615,626]
        object: ThisExpression[615,619]
        property: Identifier[620,626] name="nested"
      right: Identifier[629,635] name="nested"
  body[6]: ExpressionStatement[637,658]
    expression: AssignmentExpression[637,657] operator="="
      left: MemberExpression[637,648]
        object: ThisExpression[637,641]
        property: Identifier[642,648] name="target"
      right: Identifier[651,657] name="target"
  body[7]: ExpressionStatement[659,670]
    expression: CallExpression[659,669]
      callee: Identifier[659,666] name="lexical"
      arguments: Literal[667,668] value=0 raw="0"
  body[8]: ExpressionStatement[671,682]
    expression: CallExpression[671,681]
      callee: Identifier[671,678] name="lexical"
      arguments: Literal[679,680] value=1 raw="1"
  body[9]: ExpressionStatement[683,693]
    expression: CallExpression[683,692]
      callee: Identifier[683,689] name="nested"
      arguments: Literal[690,691] value=0 raw="0"
  body[10]: ExpressionStatement[694,704]
    expression: CallExpression[694,703]
      callee: Identifier[694,700] name="nested"
      arguments: Literal[701,702] value=1 raw="1"
  body[11]: ExpressionStatement[705,715]
    expression: CallExpression[705,714]
      callee: Identifier[705,711] name="target"
      arguments: Literal[712,713] value=0 raw="0"
  body[12]: ExpressionStatement[716,726]
    expression: CallExpression[716,725]
      callee: Identifier[716,722] name="target"
      arguments: Literal[723,724] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
"use strict";
function lexical(value) {
  switch (value) {
    case 1:
    {
      let local = "inner";
      console.log(local);
      break;
    }
    default:
    {
      console.log("outer");
      break;
    }
  }
}
function nested(value) {
  switch (value) {
    default:
    {
      {
        console.log("nested default");
        break;
      }
    }
    case 1:
    {
      {
        console.log("nested one");
        break;
      }
    }
  }
}
function target(value) {
  switch (value) {
    case 1:
    {
      for (var i = 0; i < 2; i++) {
        console.log(i);
        break;
      }
      console.log("after loop");
      break;
    }
    default:
    {
      console.log("target default");
      break;
    }
  }
}
this.lexical = lexical;
this.nested = nested;
this.target = target;
lexical(0);
lexical(1);
nested(0);
nested(1);
target(0);
target(1);
```

## prints {"mode":"minify"}: code

```
"use strict";function lexical(value){switch(value){case 1:{let local="inner";console.log(local);break}default:{console.log("outer");break}}}function nested(value){switch(value){default:{{console.log("nested default");break}}case 1:{{console.log("nested one");break}}}}function target(value){switch(value){case 1:{for(var i=0;i<2;i++){console.log(i);break}console.log("after loop");break}default:{console.log("target default");break}}}this.lexical=lexical;this.nested=nested;this.target=target;lexical(0);lexical(1);nested(0);nested(1);target(0);target(1);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
"use strict";function lexical(value){switch(value){case 1:console.log("inner");break;default:console.log("outer")}}function nested(value){console.log(value===1?"nested one":"nested default")}function target(value){if(value===1){for(var i=0;i<2;i++){console.log(i);break}console.log("after loop")}else console.log("target default")}this.lexical=lexical,this.nested=nested,this.target=target,lexical(0),lexical(1),nested(0),nested(1),target(0),target(1);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true}: code

```
"use strict";function lexical(e){switch(e){case 1:console.log("inner");break;default:console.log("outer")}}function nested(e){console.log(e===1?"nested one":"nested default")}function target(e){if(e===1){for(var t=0;t<2;t++){console.log(t);break}console.log("after loop")}else console.log("target default")}this.lexical=lexical,this.nested=nested,this.target=target,lexical(0),lexical(1),nested(0),nested(1),target(0),target(1);
```

## prints {"mode":"copy"}: code

```
"use strict";
function lexical(value) {
	switch (value) {
		case 1: {
			let local = "inner";
			console.log(local);
			break;
		}
		default: {
			console.log("outer");
			break;
		}
	}
}
function nested(value) {
	switch (value) {
		default: {{
			console.log("nested default");
			break;
		}}
		case 1: {{
			console.log("nested one");
			break;
		}}
	}
}
function target(value) {
	switch (value) {
		case 1: {
			for (var i = 0; i < 2; i++) {
				console.log(i);
				break;
			}
			console.log("after loop");
			break;
		}
		default: {
			console.log("target default");
			break;
		}
	}
}
this.lexical = lexical;
this.nested = nested;
this.target = target;
lexical(0);
lexical(1);
nested(0);
nested(1);
target(0);
target(1);

```
