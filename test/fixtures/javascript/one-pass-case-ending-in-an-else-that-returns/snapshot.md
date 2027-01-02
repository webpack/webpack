## tokenizes: tokens

```
comment[0,80|2,80|0,2]// var[81,84] name[85,88] =[89,90] [[91,92] ][92,93] ;[93,94] function[95,103] name[104,108] ([108,109] name[109,114] )[114,115] {[116,117] switch[119,125] ([126,127] name[127,132] )[132,133] {[134,135] case[138,142] num[143,144] :[144,145] if[149,151] ([152,153] name[153,156] .[156,157] name[157,163] )[163,164] name[165,168] .[168,169] name[169,173] ([173,174] string[174,180|175,179]="only" )[180,181] ;[181,182] else[186,190] return[191,197] string[198,205|199,204]="first" ;[205,206] }[208,209] name[211,214] .[214,215] name[215,219] ([219,220] string[220,227|221,226]="after" )[227,228] ;[228,229] }[230,231] function[232,240] name[241,247] ([247,248] name[248,253] )[253,254] {[255,256] switch[258,264] ([265,266] name[266,271] )[271,272] {[273,274] case[277,281] num[282,283] :[283,284] if[288,290] ([291,292] name[292,295] .[295,296] name[296,302] </>/<=/>=[303,304] num[305,306] )[306,307] return[308,314] string[315,321|316,320]="full" ;[321,322] else[326,330] name[331,334] .[334,335] name[335,339] ([339,340] string[340,348|341,347]="either" )[348,349] ;[349,350] break[354,359] ;[359,360] default[363,370] :[370,371] if[375,377] ([378,379] name[379,382] .[382,383] name[383,389] )[389,390] name[391,394] .[394,395] name[395,399] ([399,400] string[400,407|401,406]="other" )[407,408] ;[408,409] else[413,417] return[418,424] string[425,432|426,431]="never" ;[432,433] }[435,436] return[438,444] name[445,448] .[448,449] name[449,455] ;[455,456] }[457,458] name[459,466] .[466,467] name[467,470] ([470,471] name[471,475] ([475,476] num[476,477] )[477,478] ,[478,479] name[480,484] ([484,485] num[485,486] )[486,487] ,[487,488] name[489,493] ([493,494] num[494,495] )[495,496] ,[496,497] name[498,504] ([504,505] num[505,506] )[506,507] ,[507,508] name[509,515] ([515,516] num[516,517] )[517,518] ,[518,519] name[520,523] .[523,524] name[524,528] ([528,529] )[529,530] )[530,531] ;[531,532] end=533
```

## parses: tree

```
Program[0,533] sourceType="module"
  body[0]: VariableDeclaration[81,94] kind="var"
    declarations: VariableDeclarator[85,93]
      id: Identifier[85,88] name="log"
      init: ArrayExpression[91,93]
  body[1]: FunctionDeclaration[95,231]
    id: Identifier[104,108] name="only"
    params: Identifier[109,114] name="value"
    body: BlockStatement[116,231]
      body[0]: SwitchStatement[119,209]
        discriminant: Identifier[127,132] name="value"
        cases: SwitchCase[138,206]
          test: Literal[143,144] value=1 raw="1"
          consequent: IfStatement[149,206]
            test: MemberExpression[153,163]
              object: Identifier[153,156] name="log"
              property: Identifier[157,163] name="length"
            consequent: ExpressionStatement[165,182]
              expression: CallExpression[165,181]
                callee: MemberExpression[165,173]
                  object: Identifier[165,168] name="log"
                  property: Identifier[169,173] name="push"
                arguments: Literal[174,180] value="only" raw="\"only\""
            alternate: ReturnStatement[191,206]
              argument: Literal[198,205] value="first" raw="\"first\""
      body[1]: ExpressionStatement[211,229]
        expression: CallExpression[211,228]
          callee: MemberExpression[211,219]
            object: Identifier[211,214] name="log"
            property: Identifier[215,219] name="push"
          arguments: Literal[220,227] value="after" raw="\"after\""
  body[2]: FunctionDeclaration[232,458]
    id: Identifier[241,247] name="either"
    params: Identifier[248,253] name="value"
    body: BlockStatement[255,458]
      body[0]: SwitchStatement[258,436]
        discriminant: Identifier[266,271] name="value"
        cases[0]: SwitchCase[277,360]
          test: Literal[282,283] value=1 raw="1"
          consequent[0]: IfStatement[288,350]
            test: BinaryExpression[292,306] operator=">"
              left: MemberExpression[292,302]
                object: Identifier[292,295] name="log"
                property: Identifier[296,302] name="length"
              right: Literal[305,306] value=9 raw="9"
            consequent: ReturnStatement[308,322]
              argument: Literal[315,321] value="full" raw="\"full\""
            alternate: ExpressionStatement[331,350]
              expression: CallExpression[331,349]
                callee: MemberExpression[331,339]
                  object: Identifier[331,334] name="log"
                  property: Identifier[335,339] name="push"
                arguments: Literal[340,348] value="either" raw="\"either\""
          consequent[1]: BreakStatement[354,360]
        cases[1]: SwitchCase[363,433]
          consequent: IfStatement[375,433]
            test: MemberExpression[379,389]
              object: Identifier[379,382] name="log"
              property: Identifier[383,389] name="length"
            consequent: ExpressionStatement[391,409]
              expression: CallExpression[391,408]
                callee: MemberExpression[391,399]
                  object: Identifier[391,394] name="log"
                  property: Identifier[395,399] name="push"
                arguments: Literal[400,407] value="other" raw="\"other\""
            alternate: ReturnStatement[418,433]
              argument: Literal[425,432] value="never" raw="\"never\""
      body[1]: ReturnStatement[438,456]
        argument: MemberExpression[445,455]
          object: Identifier[445,448] name="log"
          property: Identifier[449,455] name="length"
  body[3]: ExpressionStatement[459,532]
    expression: CallExpression[459,531]
      callee: MemberExpression[459,470]
        object: Identifier[459,466] name="console"
        property: Identifier[467,470] name="log"
      arguments[0]: CallExpression[471,478]
        callee: Identifier[471,475] name="only"
        arguments: Literal[476,477] value=1 raw="1"
      arguments[1]: CallExpression[480,487]
        callee: Identifier[480,484] name="only"
        arguments: Literal[485,486] value=2 raw="2"
      arguments[2]: CallExpression[489,496]
        callee: Identifier[489,493] name="only"
        arguments: Literal[494,495] value=1 raw="1"
      arguments[3]: CallExpression[498,507]
        callee: Identifier[498,504] name="either"
        arguments: Literal[505,506] value=1 raw="1"
      arguments[4]: CallExpression[509,518]
        callee: Identifier[509,515] name="either"
        arguments: Literal[516,517] value=2 raw="2"
      arguments[5]: CallExpression[520,530]
        callee: MemberExpression[520,528]
          object: Identifier[520,523] name="log"
          property: Identifier[524,528] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function only(value) {
  switch (value) {
    case 1:
      if (log.length) log.push("only"); else return "first";
  }
  log.push("after");
}
function either(value) {
  switch (value) {
    case 1:
      if (log.length > 9) return "full"; else log.push("either");
      break;
    default:
      if (log.length) log.push("other"); else return "never";
  }
  return log.length;
}
console.log(only(1), only(2), only(1), either(1), either(2), log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function only(value){switch(value){case 1:if(log.length)log.push("only");else return"first"}log.push("after")}function either(value){switch(value){case 1:if(log.length>9)return"full";else log.push("either");break;default:if(log.length)log.push("other");else return"never"}return log.length}console.log(only(1),only(2),only(1),either(1),either(2),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function only(value){if(1===value){if(!log.length)return"first";log.push("only")}log.push("after")}function either(value){if(1===value){if(9<log.length)return"full";log.push("either")}else{if(!log.length)return"never";log.push("other")}return log.length}console.log(only(1),only(2),only(1),either(1),either(2),log.join());
```

## prints {"mode":"copy"}: code

```
// A `switch` made an `if` keeps what the branch before a returning `else` runs.
var log = [];
function only(value) {
	switch (value) {
		case 1:
			if (log.length) log.push("only");
			else return "first";
	}
	log.push("after");
}
function either(value) {
	switch (value) {
		case 1:
			if (log.length > 9) return "full";
			else log.push("either");
			break;
		default:
			if (log.length) log.push("other");
			else return "never";
	}
	return log.length;
}
console.log(only(1), only(2), only(1), either(1), either(2), log.join());

```
