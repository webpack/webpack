## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,11] ,[11,12] name[14,15] =[16,17] num[18,20] ;[20,21] switch[22,28] ([29,30] name[30,31] )[31,32] {[33,34] case[36,40] name[41,42] ++/--[42,44] :[44,45] break[48,53] ;[53,54] case[56,60] name[61,62] :[62,63] var[66,69] name[70,71] ;[71,72] break[75,80] ;[80,81] case[83,87] name[88,89] :[89,90] break[93,98] ;[98,99] case[101,105] name[106,107] ++/--[107,109] :[109,110] break[113,118] ;[118,119] }[120,121] name[122,129] .[129,130] name[130,133] ([133,134] name[134,135] ,[135,136] name[137,138] ,[138,139] name[140,141] )[141,142] ;[142,143] function[145,153] name[154,158] ([158,159] name[159,160] )[160,161] {[162,163] var[165,168] name[169,172] =[173,174] [[175,176] ][176,177] ;[177,178] switch[180,186] ([187,188] name[188,189] )[189,190] {[191,192] case[195,199] num[200,201] :[201,202] name[206,209] .[209,210] name[210,214] ([214,215] string[215,220|216,219]="one" )[220,221] ;[221,222] break[226,231] ;[231,232] case[235,239] ([240,241] name[241,244] .[244,245] name[245,249] ([249,250] string[250,256|251,255]="test" )[256,257] ,[257,258] num[259,260] )[260,261] :[261,262] var[266,269] name[270,271] ,[271,272] name[273,274] ;[274,275] case[278,282] num[283,284] :[284,285] var[289,292] name[293,294] ;[294,295] break[299,304] ;[304,305] case[308,312] num[313,314] :[314,315] name[319,322] .[322,323] name[323,327] ([327,328] string[328,334|329,333]="four" )[334,335] ;[335,336] }[338,339] name[341,348] .[348,349] name[349,352] ([352,353] name[353,354] ,[354,355] name[356,359] .[359,360] name[360,364] ([364,365] )[365,366] ,[366,367] name[368,369] ,[369,370] name[371,372] ,[372,373] name[374,375] )[375,376] ;[376,377] }[378,379] name[380,384] ([384,385] num[385,386] )[386,387] ;[387,388] name[389,393] ([393,394] num[394,395] )[395,396] ;[396,397] name[398,402] ([402,403] num[403,404] )[404,405] ;[405,406] name[407,411] ([411,412] num[412,413] )[413,414] ;[414,415] function[417,425] name[426,430] ([430,431] name[431,432] )[432,433] {[434,435] var[437,440] name[441,444] =[445,446] [[447,448] ][448,449] ;[449,450] switch[452,458] ([459,460] name[460,461] )[461,462] {[463,464] case[467,471] num[472,473] :[473,474] name[478,481] .[481,482] name[482,486] ([486,487] string[487,492|488,491]="one" )[492,493] ;[493,494] break[498,503] ;[503,504] case[507,511] num[512,513] :[513,514] var[518,521] name[522,523] =[524,525] num[526,527] ;[527,528] }[530,531] name[533,540] .[540,541] name[541,544] ([544,545] name[545,546] ,[546,547] name[548,551] .[551,552] name[552,556] ([556,557] )[557,558] ,[558,559] name[560,561] )[561,562] ;[562,563] }[564,565] name[566,570] ([570,571] num[571,572] )[572,573] ;[573,574] name[575,579] ([579,580] num[580,581] )[581,582] ;[582,583] for[585,588] ([589,590] var[590,593] name[594,595] =[596,597] num[598,599] ;[599,600] name[601,602] </>/<=/>=[603,604] num[605,606] ;[606,607] name[608,609] ++/--[609,611] )[611,612] {[613,614] switch[616,622] ([623,624] name[624,625] )[625,626] {[627,628] case[631,635] num[636,637] :[637,638] name[642,649] .[649,650] name[650,653] ([653,654] string[654,660|655,659]="zero" )[660,661] ;[661,662] break[666,671] ;[671,672] case[675,679] num[680,681] :[681,682] var[686,689] name[690,691] ;[691,692] }[694,695] name[697,704] .[704,705] name[705,708] ([708,709] name[709,710] ,[710,711] name[712,713] )[713,714] ;[714,715] }[716,717] end=718
```

## parses: tree

```
Program[0,718] sourceType="module"
  body[0]: VariableDeclaration[0,21] kind="var"
    declarations[0]: VariableDeclarator[4,11]
      id: Identifier[4,5] name="a"
      init: Literal[8,11] value=100 raw="100"
    declarations[1]: VariableDeclarator[14,20]
      id: Identifier[14,15] name="b"
      init: Literal[18,20] value=10 raw="10"
  body[1]: SwitchStatement[22,121]
    discriminant: Identifier[30,31] name="b"
    cases[0]: SwitchCase[36,54]
      test: UpdateExpression[41,44] operator="--"
        argument: Identifier[41,42] name="a"
      consequent: BreakStatement[48,54]
    cases[1]: SwitchCase[56,81]
      test: Identifier[61,62] name="b"
      consequent[0]: VariableDeclaration[66,72] kind="var"
        declarations: VariableDeclarator[70,71]
          id: Identifier[70,71] name="c"
      consequent[1]: BreakStatement[75,81]
    cases[2]: SwitchCase[83,99]
      test: Identifier[88,89] name="a"
      consequent: BreakStatement[93,99]
    cases[3]: SwitchCase[101,119]
      test: UpdateExpression[106,109] operator="--"
        argument: Identifier[106,107] name="a"
      consequent: BreakStatement[113,119]
  body[2]: ExpressionStatement[122,143]
    expression: CallExpression[122,142]
      callee: MemberExpression[122,133]
        object: Identifier[122,129] name="console"
        property: Identifier[130,133] name="log"
      arguments[0]: Identifier[134,135] name="a"
      arguments[1]: Identifier[137,138] name="b"
      arguments[2]: Identifier[140,141] name="c"
  body[3]: FunctionDeclaration[145,379]
    id: Identifier[154,158] name="pick"
    params: Identifier[159,160] name="x"
    body: BlockStatement[162,379]
      body[0]: VariableDeclaration[165,178] kind="var"
        declarations: VariableDeclarator[169,177]
          id: Identifier[169,172] name="log"
          init: ArrayExpression[175,177]
      body[1]: SwitchStatement[180,339]
        discriminant: Identifier[188,189] name="x"
        cases[0]: SwitchCase[195,232]
          test: Literal[200,201] value=1 raw="1"
          consequent[0]: ExpressionStatement[206,222]
            expression: CallExpression[206,221]
              callee: MemberExpression[206,214]
                object: Identifier[206,209] name="log"
                property: Identifier[210,214] name="push"
              arguments: Literal[215,220] value="one" raw="\"one\""
          consequent[1]: BreakStatement[226,232]
        cases[1]: SwitchCase[235,275]
          test: SequenceExpression[241,260]
            expressions[0]: CallExpression[241,257]
              callee: MemberExpression[241,249]
                object: Identifier[241,244] name="log"
                property: Identifier[245,249] name="push"
              arguments: Literal[250,256] value="test" raw="\"test\""
            expressions[1]: Literal[259,260] value=2 raw="2"
          consequent: VariableDeclaration[266,275] kind="var"
            declarations[0]: VariableDeclarator[270,271]
              id: Identifier[270,271] name="d"
            declarations[1]: VariableDeclarator[273,274]
              id: Identifier[273,274] name="e"
        cases[2]: SwitchCase[278,305]
          test: Literal[283,284] value=3 raw="3"
          consequent[0]: VariableDeclaration[289,295] kind="var"
            declarations: VariableDeclarator[293,294]
              id: Identifier[293,294] name="f"
          consequent[1]: BreakStatement[299,305]
        cases[3]: SwitchCase[308,336]
          test: Literal[313,314] value=4 raw="4"
          consequent: ExpressionStatement[319,336]
            expression: CallExpression[319,335]
              callee: MemberExpression[319,327]
                object: Identifier[319,322] name="log"
                property: Identifier[323,327] name="push"
              arguments: Literal[328,334] value="four" raw="\"four\""
      body[2]: ExpressionStatement[341,377]
        expression: CallExpression[341,376]
          callee: MemberExpression[341,352]
            object: Identifier[341,348] name="console"
            property: Identifier[349,352] name="log"
          arguments[0]: Identifier[353,354] name="x"
          arguments[1]: CallExpression[356,366]
            callee: MemberExpression[356,364]
              object: Identifier[356,359] name="log"
              property: Identifier[360,364] name="join"
          arguments[2]: Identifier[368,369] name="d"
          arguments[3]: Identifier[371,372] name="e"
          arguments[4]: Identifier[374,375] name="f"
  body[4]: ExpressionStatement[380,388]
    expression: CallExpression[380,387]
      callee: Identifier[380,384] name="pick"
      arguments: Literal[385,386] value=1 raw="1"
  body[5]: ExpressionStatement[389,397]
    expression: CallExpression[389,396]
      callee: Identifier[389,393] name="pick"
      arguments: Literal[394,395] value=2 raw="2"
  body[6]: ExpressionStatement[398,406]
    expression: CallExpression[398,405]
      callee: Identifier[398,402] name="pick"
      arguments: Literal[403,404] value=3 raw="3"
  body[7]: ExpressionStatement[407,415]
    expression: CallExpression[407,414]
      callee: Identifier[407,411] name="pick"
      arguments: Literal[412,413] value=4 raw="4"
  body[8]: FunctionDeclaration[417,565]
    id: Identifier[426,430] name="kept"
    params: Identifier[431,432] name="x"
    body: BlockStatement[434,565]
      body[0]: VariableDeclaration[437,450] kind="var"
        declarations: VariableDeclarator[441,449]
          id: Identifier[441,444] name="log"
          init: ArrayExpression[447,449]
      body[1]: SwitchStatement[452,531]
        discriminant: Identifier[460,461] name="x"
        cases[0]: SwitchCase[467,504]
          test: Literal[472,473] value=1 raw="1"
          consequent[0]: ExpressionStatement[478,494]
            expression: CallExpression[478,493]
              callee: MemberExpression[478,486]
                object: Identifier[478,481] name="log"
                property: Identifier[482,486] name="push"
              arguments: Literal[487,492] value="one" raw="\"one\""
          consequent[1]: BreakStatement[498,504]
        cases[1]: SwitchCase[507,528]
          test: Literal[512,513] value=2 raw="2"
          consequent: VariableDeclaration[518,528] kind="var"
            declarations: VariableDeclarator[522,527]
              id: Identifier[522,523] name="g"
              init: Literal[526,527] value=1 raw="1"
      body[2]: ExpressionStatement[533,563]
        expression: CallExpression[533,562]
          callee: MemberExpression[533,544]
            object: Identifier[533,540] name="console"
            property: Identifier[541,544] name="log"
          arguments[0]: Identifier[545,546] name="x"
          arguments[1]: CallExpression[548,558]
            callee: MemberExpression[548,556]
              object: Identifier[548,551] name="log"
              property: Identifier[552,556] name="join"
          arguments[2]: Identifier[560,561] name="g"
  body[9]: ExpressionStatement[566,574]
    expression: CallExpression[566,573]
      callee: Identifier[566,570] name="kept"
      arguments: Literal[571,572] value=1 raw="1"
  body[10]: ExpressionStatement[575,583]
    expression: CallExpression[575,582]
      callee: Identifier[575,579] name="kept"
      arguments: Literal[580,581] value=2 raw="2"
  body[11]: ForStatement[585,717]
    init: VariableDeclaration[590,599] kind="var"
      declarations: VariableDeclarator[594,599]
        id: Identifier[594,595] name="i"
        init: Literal[598,599] value=0 raw="0"
    test: BinaryExpression[601,606] operator="<"
      left: Identifier[601,602] name="i"
      right: Literal[605,606] value=3 raw="3"
    update: UpdateExpression[608,611] operator="++"
      argument: Identifier[608,609] name="i"
    body: BlockStatement[613,717]
      body[0]: SwitchStatement[616,695]
        discriminant: Identifier[624,625] name="i"
        cases[0]: SwitchCase[631,672]
          test: Literal[636,637] value=0 raw="0"
          consequent[0]: ExpressionStatement[642,662]
            expression: CallExpression[642,661]
              callee: MemberExpression[642,653]
                object: Identifier[642,649] name="console"
                property: Identifier[650,653] name="log"
              arguments: Literal[654,660] value="zero" raw="\"zero\""
          consequent[1]: BreakStatement[666,672]
        cases[1]: SwitchCase[675,692]
          test: Literal[680,681] value=1 raw="1"
          consequent: VariableDeclaration[686,692] kind="var"
            declarations: VariableDeclarator[690,691]
              id: Identifier[690,691] name="v"
      body[1]: ExpressionStatement[697,715]
        expression: CallExpression[697,714]
          callee: MemberExpression[697,708]
            object: Identifier[697,704] name="console"
            property: Identifier[705,708] name="log"
          arguments[0]: Identifier[709,710] name="i"
          arguments[1]: Identifier[712,713] name="v"
```

## prints {"mode":"beautify"}: code

```
var a = 100, b = 10;
switch (b) {
  case a--:
    break;
  case b:
    var c;
    break;
  case a:
    break;
  case a--:
    break;
}
console.log(a, b, c);

function pick(x) {
  var log = [];
  switch (x) {
    case 1:
      log.push("one");
      break;
    case log.push("test"), 2:
      var d, e;
    case 3:
      var f;
      break;
    case 4:
      log.push("four");
  }
  console.log(x, log.join(), d, e, f);
}
pick(1);
pick(2);
pick(3);
pick(4);

function kept(x) {
  var log = [];
  switch (x) {
    case 1:
      log.push("one");
      break;
    case 2:
      var g = 1;
  }
  console.log(x, log.join(), g);
}
kept(1);
kept(2);

for (var i = 0; i < 3; i++) {
  switch (i) {
    case 0:
      console.log("zero");
      break;
    case 1:
      var v;
  }
  console.log(i, v);
}
```

## prints {"mode":"minify"}: code

```
var a=100,b=10;switch(b){case a--:break;case b:var c;break;case a:break;case a--:break}console.log(a,b,c);function pick(x){var log=[];switch(x){case 1:log.push("one");break;case log.push("test"),2:var d,e;case 3:var f;break;case 4:log.push("four")}console.log(x,log.join(),d,e,f)}pick(1);pick(2);pick(3);pick(4);function kept(x){var log=[];switch(x){case 1:log.push("one");break;case 2:var g=1}console.log(x,log.join(),g)}kept(1);kept(2);for(var i=0;i<3;i++){switch(i){case 0:console.log("zero");break;case 1:var v}console.log(i,v)}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var a=100,c;a--,console.log(a,10,c);function pick(x){var log=[];switch(x){case 1:log.push("one");break;case log.push("test"),2:var d,e;case 3:var f;break;case 4:log.push("four")}console.log(x,log.join(),d,e,f)}pick(1),pick(2),pick(3),pick(4);function kept(x){var log=[];switch(x){case 1:log.push("one");break;case 2:var g=1}console.log(x,log.join(),g)}kept(1),kept(2);for(var i=0;i<3;i++){switch(i){case 0:console.log("zero");case 1:var v}console.log(i,v)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a=100,b=10;switch(b){case a--:case b:var c;case a:case a--:}console.log(a,b,c);function pick(x){var log=[];switch(x){case 1:log.push("one");break;case log.push("test"),2:var d,e;case 3:var f;break;case 4:log.push("four")}console.log(x,log.join(),d,e,f)}pick(1),pick(2),pick(3),pick(4);function kept(x){var log=[];switch(x){case 1:log.push("one");break;case 2:var g=1}console.log(x,log.join(),g)}kept(1),kept(2);for(var i=0;i<3;i++){switch(i){case 0:console.log("zero");case 1:var v}console.log(i,v)}
```

## prints {"mode":"copy"}: code

```
var a = 100,
	b = 10;
switch (b) {
	case a--:
		break;
	case b:
		var c;
		break;
	case a:
		break;
	case a--:
		break;
}
console.log(a, b, c);

function pick(x) {
	var log = [];
	switch (x) {
		case 1:
			log.push("one");
			break;
		case (log.push("test"), 2):
			var d, e;
		case 3:
			var f;
			break;
		case 4:
			log.push("four");
	}
	console.log(x, log.join(), d, e, f);
}
pick(1);
pick(2);
pick(3);
pick(4);

function kept(x) {
	var log = [];
	switch (x) {
		case 1:
			log.push("one");
			break;
		case 2:
			var g = 1;
	}
	console.log(x, log.join(), g);
}
kept(1);
kept(2);

for (var i = 0; i < 3; i++) {
	switch (i) {
		case 0:
			console.log("zero");
			break;
		case 1:
			var v;
	}
	console.log(i, v);
}

```
