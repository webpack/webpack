## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] [[11,12] ][12,13] ;[13,14] function[15,23] name[24,28] ([28,29] name[29,34] )[34,35] {[36,37] name[39,43] .[43,44] name[44,48] ([48,49] name[49,54] )[54,55] ;[55,56] return[58,64] name[65,70] ;[70,71] }[72,73] function[74,82] name[83,87] ([87,88] name[88,93] )[93,94] {[95,96] switch[98,104] ([105,106] name[106,111] )[111,112] {[113,114] case[117,121] name[122,126] ([126,127] num[127,128] )[128,129] :[129,130] name[134,141] .[141,142] name[142,145] ([145,146] string[146,152|147,151]="last" ,[152,153] name[154,159] )[159,160] ;[160,161] break[165,170] ;[170,171] case[174,178] name[179,183] ([183,184] num[184,185] )[185,186] :[186,187] case[190,194] name[195,199] ([199,200] num[200,201] )[201,202] :[202,203] name[207,214] .[214,215] name[215,218] ([218,219] string[219,225|220,224]="last" ,[225,226] name[227,232] )[232,233] ;[233,234] }[236,237] }[238,239] function[240,248] name[249,254] ([254,255] name[255,260] )[260,261] {[262,263] switch[265,271] ([272,273] name[273,278] )[278,279] {[280,281] case[284,288] name[289,293] ([293,294] num[294,295] )[295,296] :[296,297] name[301,308] .[308,309] name[309,312] ([312,313] string[313,320|314,319]="shell" ,[320,321] name[322,327] )[327,328] ;[328,329] break[333,338] ;[338,339] case[342,346] name[347,351] ([351,352] num[352,353] )[353,354] :[354,355] case[358,362] name[363,367] ([367,368] num[368,369] )[369,370] :[370,371] default[374,381] :[381,382] name[386,393] .[393,394] name[394,397] ([397,398] string[398,405|399,404]="shell" ,[405,406] name[407,412] )[412,413] ;[413,414] }[416,417] }[418,419] function[420,428] name[429,434] ([434,435] name[435,440] )[440,441] {[442,443] switch[445,451] ([452,453] name[453,458] )[458,459] {[460,461] case[464,468] num[469,470] :[470,471] name[475,482] .[482,483] name[483,486] ([486,487] string[487,494|488,493]="apart" ,[494,495] name[496,501] )[501,502] ;[502,503] break[507,512] ;[512,513] case[516,520] name[521,525] ([525,526] num[526,527] )[527,528] :[528,529] case[532,536] num[537,538] :[538,539] name[543,550] .[550,551] name[551,554] ([554,555] string[555,562|556,561]="apart" ,[562,563] name[564,569] )[569,570] ;[570,571] break[575,580] ;[580,581] case[584,588] num[589,590] :[590,591] name[595,602] .[602,603] name[603,606] ([606,607] string[607,614|608,613]="other" ,[614,615] name[616,621] )[621,622] ;[622,623] break[627,632] ;[632,633] case[636,640] num[641,642] :[642,643] name[647,654] .[654,655] name[655,658] ([658,659] string[659,666|660,665]="apart" ,[666,667] name[668,673] )[673,674] ;[674,675] break[679,684] ;[684,685] case[688,692] name[693,697] ([697,698] num[698,699] )[699,700] :[700,701] case[704,708] num[709,710] :[710,711] name[715,722] .[722,723] name[723,726] ([726,727] string[727,734|728,733]="apart" ,[734,735] name[736,741] )[741,742] ;[742,743] }[745,746] }[747,748] for[749,752] ([753,754] var[754,757] name[758,759] =[760,761] num[762,763] ;[763,764] name[765,766] </>/<=/>=[767,768] num[769,770] ;[770,771] name[772,773] ++/--[773,775] )[775,776] {[777,778] name[780,784] ([784,785] name[785,786] )[786,787] ;[787,788] name[790,795] ([795,796] name[796,797] )[797,798] ;[798,799] name[801,806] ([806,807] name[807,808] )[808,809] ;[809,810] }[811,812] name[813,820] .[820,821] name[821,824] ([824,825] name[825,829] .[829,830] name[830,834] ([834,835] )[835,836] )[836,837] ;[837,838] end=839
```

## parses: tree

```
Program[0,839] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[11,13]
  body[1]: FunctionDeclaration[15,73]
    id: Identifier[24,28] name="test"
    params: Identifier[29,34] name="value"
    body: BlockStatement[36,73]
      body[0]: ExpressionStatement[39,56]
        expression: CallExpression[39,55]
          callee: MemberExpression[39,48]
            object: Identifier[39,43] name="seen"
            property: Identifier[44,48] name="push"
          arguments: Identifier[49,54] name="value"
      body[1]: ReturnStatement[58,71]
        argument: Identifier[65,70] name="value"
  body[2]: FunctionDeclaration[74,239]
    id: Identifier[83,87] name="last"
    params: Identifier[88,93] name="value"
    body: BlockStatement[95,239]
      body: SwitchStatement[98,237]
        discriminant: Identifier[106,111] name="value"
        cases[0]: SwitchCase[117,171]
          test: CallExpression[122,129]
            callee: Identifier[122,126] name="test"
            arguments: Literal[127,128] value=1 raw="1"
          consequent[0]: ExpressionStatement[134,161]
            expression: CallExpression[134,160]
              callee: MemberExpression[134,145]
                object: Identifier[134,141] name="console"
                property: Identifier[142,145] name="log"
              arguments[0]: Literal[146,152] value="last" raw="\"last\""
              arguments[1]: Identifier[154,159] name="value"
          consequent[1]: BreakStatement[165,171]
        cases[1]: SwitchCase[174,187]
          test: CallExpression[179,186]
            callee: Identifier[179,183] name="test"
            arguments: Literal[184,185] value=2 raw="2"
        cases[2]: SwitchCase[190,234]
          test: CallExpression[195,202]
            callee: Identifier[195,199] name="test"
            arguments: Literal[200,201] value=3 raw="3"
          consequent: ExpressionStatement[207,234]
            expression: CallExpression[207,233]
              callee: MemberExpression[207,218]
                object: Identifier[207,214] name="console"
                property: Identifier[215,218] name="log"
              arguments[0]: Literal[219,225] value="last" raw="\"last\""
              arguments[1]: Identifier[227,232] name="value"
  body[3]: FunctionDeclaration[240,419]
    id: Identifier[249,254] name="shell"
    params: Identifier[255,260] name="value"
    body: BlockStatement[262,419]
      body: SwitchStatement[265,417]
        discriminant: Identifier[273,278] name="value"
        cases[0]: SwitchCase[284,339]
          test: CallExpression[289,296]
            callee: Identifier[289,293] name="test"
            arguments: Literal[294,295] value=1 raw="1"
          consequent[0]: ExpressionStatement[301,329]
            expression: CallExpression[301,328]
              callee: MemberExpression[301,312]
                object: Identifier[301,308] name="console"
                property: Identifier[309,312] name="log"
              arguments[0]: Literal[313,320] value="shell" raw="\"shell\""
              arguments[1]: Identifier[322,327] name="value"
          consequent[1]: BreakStatement[333,339]
        cases[1]: SwitchCase[342,355]
          test: CallExpression[347,354]
            callee: Identifier[347,351] name="test"
            arguments: Literal[352,353] value=2 raw="2"
        cases[2]: SwitchCase[358,371]
          test: CallExpression[363,370]
            callee: Identifier[363,367] name="test"
            arguments: Literal[368,369] value=3 raw="3"
        cases[3]: SwitchCase[374,414]
          consequent: ExpressionStatement[386,414]
            expression: CallExpression[386,413]
              callee: MemberExpression[386,397]
                object: Identifier[386,393] name="console"
                property: Identifier[394,397] name="log"
              arguments[0]: Literal[398,405] value="shell" raw="\"shell\""
              arguments[1]: Identifier[407,412] name="value"
  body[4]: FunctionDeclaration[420,748]
    id: Identifier[429,434] name="apart"
    params: Identifier[435,440] name="value"
    body: BlockStatement[442,748]
      body: SwitchStatement[445,746]
        discriminant: Identifier[453,458] name="value"
        cases[0]: SwitchCase[464,513]
          test: Literal[469,470] value=1 raw="1"
          consequent[0]: ExpressionStatement[475,503]
            expression: CallExpression[475,502]
              callee: MemberExpression[475,486]
                object: Identifier[475,482] name="console"
                property: Identifier[483,486] name="log"
              arguments[0]: Literal[487,494] value="apart" raw="\"apart\""
              arguments[1]: Identifier[496,501] name="value"
          consequent[1]: BreakStatement[507,513]
        cases[1]: SwitchCase[516,529]
          test: CallExpression[521,528]
            callee: Identifier[521,525] name="test"
            arguments: Literal[526,527] value=2 raw="2"
        cases[2]: SwitchCase[532,581]
          test: Literal[537,538] value=3 raw="3"
          consequent[0]: ExpressionStatement[543,571]
            expression: CallExpression[543,570]
              callee: MemberExpression[543,554]
                object: Identifier[543,550] name="console"
                property: Identifier[551,554] name="log"
              arguments[0]: Literal[555,562] value="apart" raw="\"apart\""
              arguments[1]: Identifier[564,569] name="value"
          consequent[1]: BreakStatement[575,581]
        cases[3]: SwitchCase[584,633]
          test: Literal[589,590] value=4 raw="4"
          consequent[0]: ExpressionStatement[595,623]
            expression: CallExpression[595,622]
              callee: MemberExpression[595,606]
                object: Identifier[595,602] name="console"
                property: Identifier[603,606] name="log"
              arguments[0]: Literal[607,614] value="other" raw="\"other\""
              arguments[1]: Identifier[616,621] name="value"
          consequent[1]: BreakStatement[627,633]
        cases[4]: SwitchCase[636,685]
          test: Literal[641,642] value=5 raw="5"
          consequent[0]: ExpressionStatement[647,675]
            expression: CallExpression[647,674]
              callee: MemberExpression[647,658]
                object: Identifier[647,654] name="console"
                property: Identifier[655,658] name="log"
              arguments[0]: Literal[659,666] value="apart" raw="\"apart\""
              arguments[1]: Identifier[668,673] name="value"
          consequent[1]: BreakStatement[679,685]
        cases[5]: SwitchCase[688,701]
          test: CallExpression[693,700]
            callee: Identifier[693,697] name="test"
            arguments: Literal[698,699] value=6 raw="6"
        cases[6]: SwitchCase[704,743]
          test: Literal[709,710] value=7 raw="7"
          consequent: ExpressionStatement[715,743]
            expression: CallExpression[715,742]
              callee: MemberExpression[715,726]
                object: Identifier[715,722] name="console"
                property: Identifier[723,726] name="log"
              arguments[0]: Literal[727,734] value="apart" raw="\"apart\""
              arguments[1]: Identifier[736,741] name="value"
  body[5]: ForStatement[749,812]
    init: VariableDeclaration[754,763] kind="var"
      declarations: VariableDeclarator[758,763]
        id: Identifier[758,759] name="i"
        init: Literal[762,763] value=0 raw="0"
    test: BinaryExpression[765,770] operator="<"
      left: Identifier[765,766] name="i"
      right: Literal[769,770] value=9 raw="9"
    update: UpdateExpression[772,775] operator="++"
      argument: Identifier[772,773] name="i"
    body: BlockStatement[777,812]
      body[0]: ExpressionStatement[780,788]
        expression: CallExpression[780,787]
          callee: Identifier[780,784] name="last"
          arguments: Identifier[785,786] name="i"
      body[1]: ExpressionStatement[790,799]
        expression: CallExpression[790,798]
          callee: Identifier[790,795] name="shell"
          arguments: Identifier[796,797] name="i"
      body[2]: ExpressionStatement[801,810]
        expression: CallExpression[801,809]
          callee: Identifier[801,806] name="apart"
          arguments: Identifier[807,808] name="i"
  body[6]: ExpressionStatement[813,838]
    expression: CallExpression[813,837]
      callee: MemberExpression[813,824]
        object: Identifier[813,820] name="console"
        property: Identifier[821,824] name="log"
      arguments: CallExpression[825,836]
        callee: MemberExpression[825,834]
          object: Identifier[825,829] name="seen"
          property: Identifier[830,834] name="join"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
function test(value) {
  seen.push(value);
  return value;
}
function last(value) {
  switch (value) {
    case test(1):
      console.log("last", value);
      break;
    case test(2):
    case test(3):
      console.log("last", value);
  }
}
function shell(value) {
  switch (value) {
    case test(1):
      console.log("shell", value);
      break;
    case test(2):
    case test(3):
    default:
      console.log("shell", value);
  }
}
function apart(value) {
  switch (value) {
    case 1:
      console.log("apart", value);
      break;
    case test(2):
    case 3:
      console.log("apart", value);
      break;
    case 4:
      console.log("other", value);
      break;
    case 5:
      console.log("apart", value);
      break;
    case test(6):
    case 7:
      console.log("apart", value);
  }
}
for (var i = 0; i < 9; i++) {
  last(i);
  shell(i);
  apart(i);
}
console.log(seen.join());
```

## prints {"mode":"minify"}: code

```
var seen=[];function test(value){seen.push(value);return value}function last(value){switch(value){case test(1):console.log("last",value);break;case test(2):case test(3):console.log("last",value)}}function shell(value){switch(value){case test(1):console.log("shell",value);break;case test(2):case test(3):default:console.log("shell",value)}}function apart(value){switch(value){case 1:console.log("apart",value);break;case test(2):case 3:console.log("apart",value);break;case 4:console.log("other",value);break;case 5:console.log("apart",value);break;case test(6):case 7:console.log("apart",value)}}for(var i=0;i<9;i++){last(i);shell(i);apart(i)}console.log(seen.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var seen=[];function test(value){return seen.push(value),value}function last(value){switch(value){case test(1):case test(2):case test(3):console.log("last",value)}}function shell(value){switch(value){case test(1):case test(2):case test(3):}console.log("shell",value)}function apart(value){switch(value){case 1:case test(2):case 3:console.log("apart",value);break;case 4:console.log("other",value);break;case 5:case test(6):case 7:console.log("apart",value)}}for(var i=0;i<9;i++)last(i),shell(i),apart(i);console.log(seen.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var seen=[];function test(value){return seen.push(value),value}function last(value){switch(value){case test(1):case test(2):case test(3):console.log("last",value)}}function shell(value){switch(value){case test(1):case test(2):case test(3):}console.log("shell",value)}function apart(value){switch(value){case 1:case test(2):case 3:console.log("apart",value);break;case 4:console.log("other",value);break;case 5:case test(6):case 7:console.log("apart",value)}}for(var i=0;i<9;i++)last(i),shell(i),apart(i);console.log(seen.join());
```

## prints {"mode":"copy"}: code

```
var seen = [];
function test(value) {
	seen.push(value);
	return value;
}
function last(value) {
	switch (value) {
		case test(1):
			console.log("last", value);
			break;
		case test(2):
		case test(3):
			console.log("last", value);
	}
}
function shell(value) {
	switch (value) {
		case test(1):
			console.log("shell", value);
			break;
		case test(2):
		case test(3):
		default:
			console.log("shell", value);
	}
}
function apart(value) {
	switch (value) {
		case 1:
			console.log("apart", value);
			break;
		case test(2):
		case 3:
			console.log("apart", value);
			break;
		case 4:
			console.log("other", value);
			break;
		case 5:
			console.log("apart", value);
			break;
		case test(6):
		case 7:
			console.log("apart", value);
	}
}
for (var i = 0; i < 9; i++) {
	last(i);
	shell(i);
	apart(i);
}
console.log(seen.join());

```
