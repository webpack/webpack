## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] [[13,14] ][14,15] ;[15,16] function[17,25] name[26,31] ([31,32] name[32,36] )[36,37] {[38,39] name[41,44] name[45,49] ;[49,50] if[52,54] ([55,56] name[56,60] )[60,61] {[62,63] name[66,70] .[70,71] name[71,75] ([75,76] num[76,77] )[77,78] ;[78,79] name[82,86] =[87,88] function[89,97] ([98,99] )[99,100] {[101,102] string[106,118|107,117]="use strict" ;[118,119] return[123,129] this[130,134] ==/!=/===/!==[135,138] null[139,143] ;[143,144] }[147,148] ;[148,149] }[151,152] else[153,157] {[158,159] name[162,166] .[166,167] name[167,171] ([171,172] num[172,173] )[173,174] ;[174,175] name[178,182] =[183,184] function[185,193] ([194,195] )[195,196] {[197,198] string[202,217|203,216]="use strict" ;[217,218] return[222,228] this[229,233] ==/!=/===/!==[234,237] null[238,242] ;[242,243] }[246,247] ;[247,248] }[250,251] return[253,259] name[260,264] .[264,265] name[265,269] ([269,270] null[270,274] )[274,275] ;[275,276] }[277,278] function[279,287] name[288,294] ([294,295] name[295,299] )[299,300] {[301,302] return[304,310] ([311,312] name[315,319] ?[323,324] function[325,333] ([334,335] )[335,336] {[337,338] string[344,356|345,355]="use strict" ;[356,357] return[363,369] this[370,374] ==/!=/===/!==[375,378] null[379,383] ;[383,384] }[389,390] :[394,395] function[396,404] ([405,406] )[406,407] {[408,409] string[415,430|416,429]="use strict" ;[430,431] return[437,443] this[444,448] ==/!=/===/!==[449,452] null[453,457] ;[457,458] }[463,464] )[466,467] .[467,468] name[468,472] ([472,473] null[473,477] )[477,478] ;[478,479] }[480,481] name[482,489] .[489,490] name[490,493] ([493,494] name[494,499] ([499,500] true[500,504] )[504,505] ,[505,506] name[507,512] ([512,513] false[513,518] )[518,519] ,[519,520] name[521,527] ([527,528] true[528,532] )[532,533] ,[533,534] name[535,541] ([541,542] false[542,547] )[547,548] ,[548,549] name[550,554] .[554,555] name[555,559] ([559,560] )[560,561] )[561,562] ;[562,563] end=564
```

## parses: tree

```
Program[0,564] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="const"
    declarations: VariableDeclarator[6,15]
      id: Identifier[6,10] name="seen"
      init: ArrayExpression[13,15]
  body[1]: FunctionDeclaration[17,278]
    id: Identifier[26,31] name="tails"
    params: Identifier[32,36] name="flag"
    body: BlockStatement[38,278]
      body[0]: VariableDeclaration[41,50] kind="let"
        declarations: VariableDeclarator[45,49]
          id: Identifier[45,49] name="read"
      body[1]: IfStatement[52,251]
        test: Identifier[56,60] name="flag"
        consequent: BlockStatement[62,152]
          body[0]: ExpressionStatement[66,79]
            expression: CallExpression[66,78]
              callee: MemberExpression[66,75]
                object: Identifier[66,70] name="seen"
                property: Identifier[71,75] name="push"
              arguments: Literal[76,77] value=1 raw="1"
          body[1]: ExpressionStatement[82,149]
            expression: AssignmentExpression[82,148] operator="="
              left: Identifier[82,86] name="read"
              right: FunctionExpression[89,148]
                body: BlockStatement[101,148]
                  body[0]: ExpressionStatement[106,119] directive="use strict"
                    expression: Literal[106,118] value="use strict" raw="\"use strict\""
                  body[1]: ReturnStatement[123,144]
                    argument: BinaryExpression[130,143] operator="==="
                      left: ThisExpression[130,134]
                      right: Literal[139,143] raw="null"
        alternate: BlockStatement[158,251]
          body[0]: ExpressionStatement[162,175]
            expression: CallExpression[162,174]
              callee: MemberExpression[162,171]
                object: Identifier[162,166] name="seen"
                property: Identifier[167,171] name="push"
              arguments: Literal[172,173] value=2 raw="2"
          body[1]: ExpressionStatement[178,248]
            expression: AssignmentExpression[178,247] operator="="
              left: Identifier[178,182] name="read"
              right: FunctionExpression[185,247]
                body: BlockStatement[197,247]
                  body[0]: ExpressionStatement[202,218] directive="use\\x20strict"
                    expression: Literal[202,217] value="use strict" raw="\"use\\x20strict\""
                  body[1]: ReturnStatement[222,243]
                    argument: BinaryExpression[229,242] operator="==="
                      left: ThisExpression[229,233]
                      right: Literal[238,242] raw="null"
      body[2]: ReturnStatement[253,276]
        argument: CallExpression[260,275]
          callee: MemberExpression[260,269]
            object: Identifier[260,264] name="read"
            property: Identifier[265,269] name="call"
          arguments: Literal[270,274] raw="null"
  body[2]: FunctionDeclaration[279,481]
    id: Identifier[288,294] name="values"
    params: Identifier[295,299] name="flag"
    body: BlockStatement[301,481]
      body: ReturnStatement[304,479]
        argument: CallExpression[311,478]
          callee: MemberExpression[311,472]
            object: ConditionalExpression[315,464]
              test: Identifier[315,319] name="flag"
              consequent: FunctionExpression[325,390]
                body: BlockStatement[337,390]
                  body[0]: ExpressionStatement[344,357] directive="use strict"
                    expression: Literal[344,356] value="use strict" raw="\"use strict\""
                  body[1]: ReturnStatement[363,384]
                    argument: BinaryExpression[370,383] operator="==="
                      left: ThisExpression[370,374]
                      right: Literal[379,383] raw="null"
              alternate: FunctionExpression[396,464]
                body: BlockStatement[408,464]
                  body[0]: ExpressionStatement[415,431] directive="use\\x20strict"
                    expression: Literal[415,430] value="use strict" raw="\"use\\x20strict\""
                  body[1]: ReturnStatement[437,458]
                    argument: BinaryExpression[444,457] operator="==="
                      left: ThisExpression[444,448]
                      right: Literal[453,457] raw="null"
            property: Identifier[468,472] name="call"
          arguments: Literal[473,477] raw="null"
  body[3]: ExpressionStatement[482,563]
    expression: CallExpression[482,562]
      callee: MemberExpression[482,493]
        object: Identifier[482,489] name="console"
        property: Identifier[490,493] name="log"
      arguments[0]: CallExpression[494,505]
        callee: Identifier[494,499] name="tails"
        arguments: Literal[500,504] value=true raw="true"
      arguments[1]: CallExpression[507,519]
        callee: Identifier[507,512] name="tails"
        arguments: Literal[513,518] value=false raw="false"
      arguments[2]: CallExpression[521,533]
        callee: Identifier[521,527] name="values"
        arguments: Literal[528,532] value=true raw="true"
      arguments[3]: CallExpression[535,548]
        callee: Identifier[535,541] name="values"
        arguments: Literal[542,547] value=false raw="false"
      arguments[4]: CallExpression[550,561]
        callee: MemberExpression[550,559]
          object: Identifier[550,554] name="seen"
          property: Identifier[555,559] name="join"
```

## prints {"mode":"beautify"}: code

```
const seen = [];
function tails(flag) {
  let read;
  if (flag) {
    seen.push(1);
    read = function () {
      "use strict";
      return this === null;
    };
  } else {
    seen.push(2);
    read = function () {
      "use\x20strict";
      return this === null;
    };
  }
  return read.call(null);
}
function values(flag) {
  return (
    flag ? function () {
      "use strict";
      return this === null;
    } : function () {
      "use\x20strict";
      return this === null;
    }
  ).call(null);
}
console.log(
  tails(true),
  tails(false),
  values(true),
  values(false),
  seen.join()
);
```

## prints {"mode":"minify"}: code

```
const seen=[];function tails(flag){let read;if(flag){seen.push(1);read=function(){"use strict";return this===null}}else{seen.push(2);read=function(){"use\x20strict";return this===null}}return read.call(null)}function values(flag){return(flag?function(){"use strict";return this===null}:function(){"use\x20strict";return this===null}).call(null)}console.log(tails(true),tails(false),values(true),values(false),seen.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
let seen=[];function tails(flag){let read;return flag?(seen.push(1),read=function(){"use strict";return this===null}):(seen.push(2),read=function(){"use\x20strict";return this===null}),read.call(null)}function values(flag){return(flag?function(){"use strict";return this===null}:function(){"use\x20strict";return this===null}).call(null)}console.log(tails(!0),tails(!1),values(!0),values(!1),seen.join());
```

## prints {"mode":"copy"}: code

```
const seen = [];
function tails(flag) {
	let read;
	if (flag) {
		seen.push(1);
		read = function () {
			"use strict";
			return this === null;
		};
	} else {
		seen.push(2);
		read = function () {
			"use\x20strict";
			return this === null;
		};
	}
	return read.call(null);
}
function values(flag) {
	return (
		flag
			? function () {
					"use strict";
					return this === null;
				}
			: function () {
					"use\x20strict";
					return this === null;
				}
	).call(null);
}
console.log(tails(true), tails(false), values(true), values(false), seen.join());

```
