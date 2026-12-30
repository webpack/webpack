## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] [[11,12] ][12,13] ;[13,14] function[15,23] name[24,28] ([28,29] name[29,34] )[34,35] {[36,37] name[39,43] .[43,44] name[44,48] ([48,49] name[49,54] )[54,55] ;[55,56] return[58,64] name[65,70] ;[70,71] }[72,73] function[74,82] name[83,88] ([88,89] name[89,94] )[94,95] {[96,97] switch[99,105] ([106,107] name[107,112] )[112,113] {[114,115] case[118,122] string[123,128|124,127]="bar" :[128,129] name[133,140] .[140,141] name[141,144] ([144,145] string[145,150|146,149]="bar" )[150,151] ;[151,152] case[155,159] string[160,165|161,164]="baz" :[165,166] name[170,177] .[177,178] name[178,181] ([181,182] string[182,187|183,186]="baz" )[187,188] ;[188,189] default[192,199] :[199,200] case[203,207] string[208,213|209,212]="qux" :[213,214] name[218,225] .[225,226] name[226,229] ([229,230] string[230,237|231,236]="other" ,[237,238] name[239,244] )[244,245] ;[245,246] }[248,249] }[250,251] function[252,260] name[261,268] ([268,269] name[269,274] )[274,275] {[276,277] switch[279,285] ([286,287] name[287,292] )[292,293] {[294,295] case[298,302] num[303,304] :[304,305] name[309,316] .[316,317] name[317,320] ([320,321] string[321,326|322,325]="one" )[326,327] ;[327,328] case[331,335] name[336,340] ([340,341] num[341,342] )[342,343] :[343,344] default[347,354] :[354,355] case[358,362] string[363,368|364,367]="qux" :[368,369] name[373,380] .[380,381] name[381,384] ([384,385] string[385,392|386,391]="other" ,[392,393] name[394,399] )[399,400] ;[400,401] }[403,404] }[405,406] function[407,415] name[416,426] ([426,427] name[427,432] )[432,433] {[434,435] switch[437,443] ([444,445] name[445,450] )[450,451] {[452,453] case[456,460] num[461,462] :[462,463] name[467,474] .[474,475] name[475,478] ([478,479] string[479,484|480,483]="one" )[484,485] ;[485,486] break[490,495] ;[495,496] default[499,506] :[506,507] case[510,514] num[515,516] :[516,517] name[521,528] .[528,529] name[529,532] ([532,533] string[533,540|534,539]="other" ,[540,541] name[542,547] )[547,548] ;[548,549] break[553,558] ;[558,559] case[562,566] name[567,571] ([571,572] num[572,573] )[573,574] :[574,575] name[579,586] .[586,587] name[587,590] ([590,591] string[591,598|592,597]="three" )[598,599] ;[599,600] }[602,603] }[604,605] var[606,609] name[610,616] =[617,618] [[619,620] string[620,625|621,624]="bar" ,[625,626] string[627,632|628,631]="baz" ,[632,633] string[634,639|635,638]="qux" ,[639,640] num[641,642] ,[642,643] num[644,645] ,[645,646] num[647,648] ,[648,649] num[650,651] ][651,652] ;[652,653] for[654,657] ([658,659] var[659,662] name[663,664] =[665,666] num[667,668] ;[668,669] name[670,671] </>/<=/>=[672,673] name[674,680] .[680,681] name[681,687] ;[687,688] name[689,690] ++/--[690,692] )[692,693] {[694,695] name[697,702] ([702,703] name[703,709] [[709,710] name[710,711] ][711,712] )[712,713] ;[713,714] name[716,723] ([723,724] name[724,730] [[730,731] name[731,732] ][732,733] )[733,734] ;[734,735] name[737,747] ([747,748] name[748,754] [[754,755] name[755,756] ][756,757] )[757,758] ;[758,759] }[760,761] name[762,769] .[769,770] name[770,773] ([773,774] name[774,778] .[778,779] name[779,783] ([783,784] )[784,785] )[785,786] ;[786,787] end=788
```

## parses: tree

```
Program[0,788] sourceType="module"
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
  body[2]: FunctionDeclaration[74,251]
    id: Identifier[83,88] name="after"
    params: Identifier[89,94] name="value"
    body: BlockStatement[96,251]
      body: SwitchStatement[99,249]
        discriminant: Identifier[107,112] name="value"
        cases[0]: SwitchCase[118,152]
          test: Literal[123,128] value="bar" raw="\"bar\""
          consequent: ExpressionStatement[133,152]
            expression: CallExpression[133,151]
              callee: MemberExpression[133,144]
                object: Identifier[133,140] name="console"
                property: Identifier[141,144] name="log"
              arguments: Literal[145,150] value="bar" raw="\"bar\""
        cases[1]: SwitchCase[155,189]
          test: Literal[160,165] value="baz" raw="\"baz\""
          consequent: ExpressionStatement[170,189]
            expression: CallExpression[170,188]
              callee: MemberExpression[170,181]
                object: Identifier[170,177] name="console"
                property: Identifier[178,181] name="log"
              arguments: Literal[182,187] value="baz" raw="\"baz\""
        cases[2]: SwitchCase[192,200]
        cases[3]: SwitchCase[203,246]
          test: Literal[208,213] value="qux" raw="\"qux\""
          consequent: ExpressionStatement[218,246]
            expression: CallExpression[218,245]
              callee: MemberExpression[218,229]
                object: Identifier[218,225] name="console"
                property: Identifier[226,229] name="log"
              arguments[0]: Literal[230,237] value="other" raw="\"other\""
              arguments[1]: Identifier[239,244] name="value"
  body[3]: FunctionDeclaration[252,406]
    id: Identifier[261,268] name="between"
    params: Identifier[269,274] name="value"
    body: BlockStatement[276,406]
      body: SwitchStatement[279,404]
        discriminant: Identifier[287,292] name="value"
        cases[0]: SwitchCase[298,328]
          test: Literal[303,304] value=1 raw="1"
          consequent: ExpressionStatement[309,328]
            expression: CallExpression[309,327]
              callee: MemberExpression[309,320]
                object: Identifier[309,316] name="console"
                property: Identifier[317,320] name="log"
              arguments: Literal[321,326] value="one" raw="\"one\""
        cases[1]: SwitchCase[331,344]
          test: CallExpression[336,343]
            callee: Identifier[336,340] name="test"
            arguments: Literal[341,342] value=2 raw="2"
        cases[2]: SwitchCase[347,355]
        cases[3]: SwitchCase[358,401]
          test: Literal[363,368] value="qux" raw="\"qux\""
          consequent: ExpressionStatement[373,401]
            expression: CallExpression[373,400]
              callee: MemberExpression[373,384]
                object: Identifier[373,380] name="console"
                property: Identifier[381,384] name="log"
              arguments[0]: Literal[385,392] value="other" raw="\"other\""
              arguments[1]: Identifier[394,399] name="value"
  body[4]: FunctionDeclaration[407,605]
    id: Identifier[416,426] name="beforeCall"
    params: Identifier[427,432] name="value"
    body: BlockStatement[434,605]
      body: SwitchStatement[437,603]
        discriminant: Identifier[445,450] name="value"
        cases[0]: SwitchCase[456,496]
          test: Literal[461,462] value=1 raw="1"
          consequent[0]: ExpressionStatement[467,486]
            expression: CallExpression[467,485]
              callee: MemberExpression[467,478]
                object: Identifier[467,474] name="console"
                property: Identifier[475,478] name="log"
              arguments: Literal[479,484] value="one" raw="\"one\""
          consequent[1]: BreakStatement[490,496]
        cases[1]: SwitchCase[499,507]
        cases[2]: SwitchCase[510,559]
          test: Literal[515,516] value=2 raw="2"
          consequent[0]: ExpressionStatement[521,549]
            expression: CallExpression[521,548]
              callee: MemberExpression[521,532]
                object: Identifier[521,528] name="console"
                property: Identifier[529,532] name="log"
              arguments[0]: Literal[533,540] value="other" raw="\"other\""
              arguments[1]: Identifier[542,547] name="value"
          consequent[1]: BreakStatement[553,559]
        cases[3]: SwitchCase[562,600]
          test: CallExpression[567,574]
            callee: Identifier[567,571] name="test"
            arguments: Literal[572,573] value=3 raw="3"
          consequent: ExpressionStatement[579,600]
            expression: CallExpression[579,599]
              callee: MemberExpression[579,590]
                object: Identifier[579,586] name="console"
                property: Identifier[587,590] name="log"
              arguments: Literal[591,598] value="three" raw="\"three\""
  body[5]: VariableDeclaration[606,653] kind="var"
    declarations: VariableDeclarator[610,652]
      id: Identifier[610,616] name="values"
      init: ArrayExpression[619,652]
        elements[0]: Literal[620,625] value="bar" raw="\"bar\""
        elements[1]: Literal[627,632] value="baz" raw="\"baz\""
        elements[2]: Literal[634,639] value="qux" raw="\"qux\""
        elements[3]: Literal[641,642] value=1 raw="1"
        elements[4]: Literal[644,645] value=2 raw="2"
        elements[5]: Literal[647,648] value=3 raw="3"
        elements[6]: Literal[650,651] value=4 raw="4"
  body[6]: ForStatement[654,761]
    init: VariableDeclaration[659,668] kind="var"
      declarations: VariableDeclarator[663,668]
        id: Identifier[663,664] name="i"
        init: Literal[667,668] value=0 raw="0"
    test: BinaryExpression[670,687] operator="<"
      left: Identifier[670,671] name="i"
      right: MemberExpression[674,687]
        object: Identifier[674,680] name="values"
        property: Identifier[681,687] name="length"
    update: UpdateExpression[689,692] operator="++"
      argument: Identifier[689,690] name="i"
    body: BlockStatement[694,761]
      body[0]: ExpressionStatement[697,714]
        expression: CallExpression[697,713]
          callee: Identifier[697,702] name="after"
          arguments: MemberExpression[703,712] computed
            object: Identifier[703,709] name="values"
            property: Identifier[710,711] name="i"
      body[1]: ExpressionStatement[716,735]
        expression: CallExpression[716,734]
          callee: Identifier[716,723] name="between"
          arguments: MemberExpression[724,733] computed
            object: Identifier[724,730] name="values"
            property: Identifier[731,732] name="i"
      body[2]: ExpressionStatement[737,759]
        expression: CallExpression[737,758]
          callee: Identifier[737,747] name="beforeCall"
          arguments: MemberExpression[748,757] computed
            object: Identifier[748,754] name="values"
            property: Identifier[755,756] name="i"
  body[7]: ExpressionStatement[762,787]
    expression: CallExpression[762,786]
      callee: MemberExpression[762,773]
        object: Identifier[762,769] name="console"
        property: Identifier[770,773] name="log"
      arguments: CallExpression[774,785]
        callee: MemberExpression[774,783]
          object: Identifier[774,778] name="seen"
          property: Identifier[779,783] name="join"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
function test(value) {
  seen.push(value);
  return value;
}
function after(value) {
  switch (value) {
    case "bar":
      console.log("bar");
    case "baz":
      console.log("baz");
    default:
    case "qux":
      console.log("other", value);
  }
}
function between(value) {
  switch (value) {
    case 1:
      console.log("one");
    case test(2):
    default:
    case "qux":
      console.log("other", value);
  }
}
function beforeCall(value) {
  switch (value) {
    case 1:
      console.log("one");
      break;
    default:
    case 2:
      console.log("other", value);
      break;
    case test(3):
      console.log("three");
  }
}
var values = ["bar", "baz", "qux", 1, 2, 3, 4];
for (var i = 0; i < values.length; i++) {
  after(values[i]);
  between(values[i]);
  beforeCall(values[i]);
}
console.log(seen.join());
```

## prints {"mode":"minify"}: code

```
var seen=[];function test(value){seen.push(value);return value}function after(value){switch(value){case"bar":console.log("bar");case"baz":console.log("baz");default:case"qux":console.log("other",value)}}function between(value){switch(value){case 1:console.log("one");case test(2):default:case"qux":console.log("other",value)}}function beforeCall(value){switch(value){case 1:console.log("one");break;default:case 2:console.log("other",value);break;case test(3):console.log("three")}}var values=["bar","baz","qux",1,2,3,4];for(var i=0;i<values.length;i++){after(values[i]);between(values[i]);beforeCall(values[i])}console.log(seen.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var seen=[];function test(value){return seen.push(value),value}function after(value){switch(value){case"bar":console.log("bar");case"baz":console.log("baz");default:console.log("other",value)}}function between(value){switch(value){case 1:console.log("one");case test(2):default:console.log("other",value)}}function beforeCall(value){switch(value){case 1:console.log("one");break;default:case 2:console.log("other",value);break;case test(3):console.log("three")}}for(var values=["bar","baz","qux",1,2,3,4],i=0;i<7;i++)after(values[i]),between(values[i]),beforeCall(values[i]);console.log(seen.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var seen=[];function test(value){return seen.push(value),value}function after(value){switch(value){case"bar":console.log("bar");case"baz":console.log("baz");default:console.log("other",value)}}function between(value){switch(value){case 1:console.log("one");case test(2):default:console.log("other",value)}}function beforeCall(value){switch(value){case 1:console.log("one");break;default:case 2:console.log("other",value);break;case test(3):console.log("three")}}for(var values=["bar","baz","qux",1,2,3,4],i=0;i<values.length;i++)after(values[i]),between(values[i]),beforeCall(values[i]);console.log(seen.join());
```

## prints {"mode":"copy"}: code

```
var seen = [];
function test(value) {
	seen.push(value);
	return value;
}
function after(value) {
	switch (value) {
		case "bar":
			console.log("bar");
		case "baz":
			console.log("baz");
		default:
		case "qux":
			console.log("other", value);
	}
}
function between(value) {
	switch (value) {
		case 1:
			console.log("one");
		case test(2):
		default:
		case "qux":
			console.log("other", value);
	}
}
function beforeCall(value) {
	switch (value) {
		case 1:
			console.log("one");
			break;
		default:
		case 2:
			console.log("other", value);
			break;
		case test(3):
			console.log("three");
	}
}
var values = ["bar", "baz", "qux", 1, 2, 3, 4];
for (var i = 0; i < values.length; i++) {
	after(values[i]);
	between(values[i]);
	beforeCall(values[i]);
}
console.log(seen.join());

```
