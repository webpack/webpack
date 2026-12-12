## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] var[20,23] name[24,25] =[26,27] ([28,29] name[29,36] .[36,37] name[37,40] ([40,41] string[41,46|42,45]="ran" )[46,47] ,[47,48] num[49,50] )[50,51] ;[51,52] return[54,60] [[61,62] name[62,63] ,[63,64] name[65,66] +/-[67,68] name[69,70] ][70,71] ;[71,72] }[73,74] function[75,83] name[84,88] ([88,89] )[89,90] {[91,92] var[94,97] name[98,99] =[100,101] num[102,103] ,[103,104] name[107,108] =[109,110] ([111,112] ([112,113] name[113,114] =[115,116] num[117,118] )[118,119] ,[119,120] num[121,122] )[122,123] ;[123,124] return[126,132] name[133,134] +/-[135,136] name[137,138] ;[138,139] }[140,141] function[142,150] name[151,156] ([156,157] )[157,158] {[159,160] function[162,170] name[171,172] ([172,173] )[173,174] {[175,176] return[179,185] name[186,187] ;[187,188] }[190,191] var[193,196] name[197,198] =[199,200] ([201,202] name[202,209] .[209,210] name[210,213] ([213,214] name[214,215] ([215,216] )[216,217] )[217,218] ,[218,219] num[220,221] )[221,222] ;[222,223] return[225,231] [[232,233] name[233,234] ,[234,235] name[236,237] ([237,238] )[238,239] ][239,240] ;[240,241] }[242,243] function[244,252] name[253,260] ([260,261] )[261,262] {[263,264] var[266,269] name[270,271] =[272,273] ([274,275] name[275,276] ([276,277] )[277,278] ,[278,279] num[280,281] )[281,282] ;[282,283] return[285,291] name[292,293] +/-[294,295] num[296,297] ;[297,298] function[300,308] name[309,310] ([310,311] )[311,312] {[313,314] name[317,324] .[324,325] name[325,328] ([328,329] string[329,333|330,332]="in" ,[333,334] name[335,336] )[336,337] ;[337,338] }[340,341] }[342,343] function[344,352] name[353,357] ([357,358] )[358,359] {[360,361] name[363,366] name[367,368] =[369,370] ([371,372] name[372,373] ([373,374] )[374,375] ,[375,376] num[377,378] )[378,379] ;[379,380] function[382,390] name[391,392] ([392,393] )[393,394] {[395,396] try[399,402] {[403,404] name[408,415] .[415,416] name[416,419] ([419,420] name[420,421] )[421,422] ;[422,423] }[426,427] catch[428,433] ([434,435] name[435,436] )[436,437] {[438,439] name[443,450] .[450,451] name[451,454] ([454,455] string[455,460|456,459]="tdz" )[460,461] ;[461,462] }[465,466] }[468,469] return[471,477] name[478,479] +/-[480,481] name[482,483] ;[483,484] }[485,486] function[487,495] name[496,500] ([500,501] )[501,502] {[503,504] for[506,509] ([510,511] var[511,514] name[515,516] =[517,518] num[519,520] ;[520,521] name[522,523] </>/<=/>=[524,525] num[526,527] ;[527,528] name[529,530] ++/--[530,532] )[532,533] {[534,535] var[538,541] name[542,543] =[544,545] ([546,547] name[547,554] .[554,555] name[555,558] ([558,559] name[559,560] )[560,561] ,[561,562] num[563,564] )[564,565] ;[565,566] }[568,569] return[571,577] name[578,579] ;[579,580] }[581,582] function[583,591] name[592,598] ([598,599] name[599,600] )[600,601] {[602,603] if[605,607] ([608,609] name[609,610] )[610,611] var[612,615] name[616,617] =[618,619] ([620,621] name[621,628] .[628,629] name[629,632] ([632,633] string[633,636|634,635]="c" )[636,637] ,[637,638] num[639,640] )[640,641] ;[641,642] return[644,650] name[651,652] ;[652,653] }[654,655] var[656,659] name[660,663] =[664,665] [[666,667] ][667,668] ;[668,669] name[670,673] name[674,678] =[679,680] ([681,682] name[682,685] .[685,686] name[686,690] ([690,691] num[691,692] )[692,693] ,[693,694] num[695,696] )[696,697] ;[697,698] name[699,706] .[706,707] name[707,710] ([710,711] name[711,716] ([716,717] )[717,718] ,[718,719] name[720,724] ([724,725] )[725,726] ,[726,727] name[728,733] ([733,734] )[734,735] ,[735,736] name[737,744] ([744,745] )[745,746] ,[746,747] name[748,752] ([752,753] )[753,754] )[754,755] ;[755,756] name[757,764] .[764,765] name[765,768] ([768,769] name[769,773] ([773,774] )[774,775] ,[775,776] name[777,783] ([783,784] num[784,785] )[785,786] ,[786,787] name[788,794] ([794,795] num[795,796] )[796,797] ,[797,798] name[799,803] +/-[804,805] name[806,810] ,[810,811] name[812,815] )[815,816] ;[816,817] end=818
```

## parses: tree

```
Program[0,818] sourceType="module"
  body[0]: FunctionDeclaration[0,74]
    id: Identifier[9,14] name="plain"
    body: BlockStatement[17,74]
      body[0]: VariableDeclaration[20,52] kind="var"
        declarations: VariableDeclarator[24,51]
          id: Identifier[24,25] name="t"
          init: SequenceExpression[29,50]
            expressions[0]: CallExpression[29,47]
              callee: MemberExpression[29,40]
                object: Identifier[29,36] name="console"
                property: Identifier[37,40] name="log"
              arguments: Literal[41,46] value="ran" raw="\"ran\""
            expressions[1]: Literal[49,50] value=4 raw="4"
      body[1]: ReturnStatement[54,72]
        argument: ArrayExpression[61,71]
          elements[0]: Identifier[62,63] name="t"
          elements[1]: BinaryExpression[65,70] operator="+"
            left: Identifier[65,66] name="t"
            right: Identifier[69,70] name="t"
  body[1]: FunctionDeclaration[75,141]
    id: Identifier[84,88] name="pair"
    body: BlockStatement[91,141]
      body[0]: VariableDeclaration[94,124] kind="var"
        declarations[0]: VariableDeclarator[98,103]
          id: Identifier[98,99] name="n"
          init: Literal[102,103] value=0 raw="0"
        declarations[1]: VariableDeclarator[107,123]
          id: Identifier[107,108] name="t"
          init: SequenceExpression[112,122]
            expressions[0]: AssignmentExpression[113,118] operator="="
              left: Identifier[113,114] name="n"
              right: Literal[117,118] value=2 raw="2"
            expressions[1]: Literal[121,122] value=4 raw="4"
      body[1]: ReturnStatement[126,139]
        argument: BinaryExpression[133,138] operator="+"
          left: Identifier[133,134] name="n"
          right: Identifier[137,138] name="t"
  body[2]: FunctionDeclaration[142,243]
    id: Identifier[151,156] name="early"
    body: BlockStatement[159,243]
      body[0]: FunctionDeclaration[162,191]
        id: Identifier[171,172] name="k"
        body: BlockStatement[175,191]
          body: ReturnStatement[179,188]
            argument: Identifier[186,187] name="t"
      body[1]: VariableDeclaration[193,223] kind="var"
        declarations: VariableDeclarator[197,222]
          id: Identifier[197,198] name="t"
          init: SequenceExpression[202,221]
            expressions[0]: CallExpression[202,218]
              callee: MemberExpression[202,213]
                object: Identifier[202,209] name="console"
                property: Identifier[210,213] name="log"
              arguments: CallExpression[214,217]
                callee: Identifier[214,215] name="k"
            expressions[1]: Literal[220,221] value=4 raw="4"
      body[2]: ReturnStatement[225,241]
        argument: ArrayExpression[232,240]
          elements[0]: Identifier[233,234] name="t"
          elements[1]: CallExpression[236,239]
            callee: Identifier[236,237] name="k"
  body[3]: FunctionDeclaration[244,343]
    id: Identifier[253,260] name="hoisted"
    body: BlockStatement[263,343]
      body[0]: VariableDeclaration[266,283] kind="var"
        declarations: VariableDeclarator[270,282]
          id: Identifier[270,271] name="t"
          init: SequenceExpression[275,281]
            expressions[0]: CallExpression[275,278]
              callee: Identifier[275,276] name="h"
            expressions[1]: Literal[280,281] value=4 raw="4"
      body[1]: ReturnStatement[285,298]
        argument: BinaryExpression[292,297] operator="+"
          left: Identifier[292,293] name="t"
          right: Literal[296,297] value=1 raw="1"
      body[2]: FunctionDeclaration[300,341]
        id: Identifier[309,310] name="h"
        body: BlockStatement[313,341]
          body: ExpressionStatement[317,338]
            expression: CallExpression[317,337]
              callee: MemberExpression[317,328]
                object: Identifier[317,324] name="console"
                property: Identifier[325,328] name="log"
              arguments[0]: Literal[329,333] value="in" raw="\"in\""
              arguments[1]: Identifier[335,336] name="t"
  body[4]: FunctionDeclaration[344,486]
    id: Identifier[353,357] name="zone"
    body: BlockStatement[360,486]
      body[0]: VariableDeclaration[363,380] kind="let"
        declarations: VariableDeclarator[367,379]
          id: Identifier[367,368] name="t"
          init: SequenceExpression[372,378]
            expressions[0]: CallExpression[372,375]
              callee: Identifier[372,373] name="f"
            expressions[1]: Literal[377,378] value=1 raw="1"
      body[1]: FunctionDeclaration[382,469]
        id: Identifier[391,392] name="f"
        body: BlockStatement[395,469]
          body: TryStatement[399,466]
            block: BlockStatement[403,427]
              body: ExpressionStatement[408,423]
                expression: CallExpression[408,422]
                  callee: MemberExpression[408,419]
                    object: Identifier[408,415] name="console"
                    property: Identifier[416,419] name="log"
                  arguments: Identifier[420,421] name="t"
            handler: CatchClause[428,466]
              param: Identifier[435,436] name="e"
              body: BlockStatement[438,466]
                body: ExpressionStatement[443,462]
                  expression: CallExpression[443,461]
                    callee: MemberExpression[443,454]
                      object: Identifier[443,450] name="console"
                      property: Identifier[451,454] name="log"
                    arguments: Literal[455,460] value="tdz" raw="\"tdz\""
      body[2]: ReturnStatement[471,484]
        argument: BinaryExpression[478,483] operator="+"
          left: Identifier[478,479] name="t"
          right: Identifier[482,483] name="t"
  body[5]: FunctionDeclaration[487,582]
    id: Identifier[496,500] name="loop"
    body: BlockStatement[503,582]
      body[0]: ForStatement[506,569]
        init: VariableDeclaration[511,520] kind="var"
          declarations: VariableDeclarator[515,520]
            id: Identifier[515,516] name="i"
            init: Literal[519,520] value=0 raw="0"
        test: BinaryExpression[522,527] operator="<"
          left: Identifier[522,523] name="i"
          right: Literal[526,527] value=2 raw="2"
        update: UpdateExpression[529,532] operator="++"
          argument: Identifier[529,530] name="i"
        body: BlockStatement[534,569]
          body: VariableDeclaration[538,566] kind="var"
            declarations: VariableDeclarator[542,565]
              id: Identifier[542,543] name="t"
              init: SequenceExpression[547,564]
                expressions[0]: CallExpression[547,561]
                  callee: MemberExpression[547,558]
                    object: Identifier[547,554] name="console"
                    property: Identifier[555,558] name="log"
                  arguments: Identifier[559,560] name="i"
                expressions[1]: Literal[563,564] value=5 raw="5"
      body[1]: ReturnStatement[571,580]
        argument: Identifier[578,579] name="t"
  body[6]: FunctionDeclaration[583,655]
    id: Identifier[592,598] name="branch"
    params: Identifier[599,600] name="c"
    body: BlockStatement[602,655]
      body[0]: IfStatement[605,642]
        test: Identifier[609,610] name="c"
        consequent: VariableDeclaration[612,642] kind="var"
          declarations: VariableDeclarator[616,641]
            id: Identifier[616,617] name="t"
            init: SequenceExpression[621,640]
              expressions[0]: CallExpression[621,637]
                callee: MemberExpression[621,632]
                  object: Identifier[621,628] name="console"
                  property: Identifier[629,632] name="log"
                arguments: Literal[633,636] value="c" raw="\"c\""
              expressions[1]: Literal[639,640] value=1 raw="1"
      body[1]: ReturnStatement[644,653]
        argument: Identifier[651,652] name="t"
  body[7]: VariableDeclaration[656,669] kind="var"
    declarations: VariableDeclarator[660,668]
      id: Identifier[660,663] name="out"
      init: ArrayExpression[666,668]
  body[8]: VariableDeclaration[670,698] kind="let"
    declarations: VariableDeclarator[674,697]
      id: Identifier[674,678] name="list"
      init: SequenceExpression[682,696]
        expressions[0]: CallExpression[682,693]
          callee: MemberExpression[682,690]
            object: Identifier[682,685] name="out"
            property: Identifier[686,690] name="push"
          arguments: Literal[691,692] value=0 raw="0"
        expressions[1]: Literal[695,696] value=1 raw="1"
  body[9]: ExpressionStatement[699,756]
    expression: CallExpression[699,755]
      callee: MemberExpression[699,710]
        object: Identifier[699,706] name="console"
        property: Identifier[707,710] name="log"
      arguments[0]: CallExpression[711,718]
        callee: Identifier[711,716] name="plain"
      arguments[1]: CallExpression[720,726]
        callee: Identifier[720,724] name="pair"
      arguments[2]: CallExpression[728,735]
        callee: Identifier[728,733] name="early"
      arguments[3]: CallExpression[737,746]
        callee: Identifier[737,744] name="hoisted"
      arguments[4]: CallExpression[748,754]
        callee: Identifier[748,752] name="zone"
  body[10]: ExpressionStatement[757,817]
    expression: CallExpression[757,816]
      callee: MemberExpression[757,768]
        object: Identifier[757,764] name="console"
        property: Identifier[765,768] name="log"
      arguments[0]: CallExpression[769,775]
        callee: Identifier[769,773] name="loop"
      arguments[1]: CallExpression[777,786]
        callee: Identifier[777,783] name="branch"
        arguments: Literal[784,785] value=0 raw="0"
      arguments[2]: CallExpression[788,797]
        callee: Identifier[788,794] name="branch"
        arguments: Literal[795,796] value=1 raw="1"
      arguments[3]: BinaryExpression[799,810] operator="+"
        left: Identifier[799,803] name="list"
        right: Identifier[806,810] name="list"
      arguments[4]: Identifier[812,815] name="out"
```

## prints {"mode":"beautify"}: code

```
function plain() {
  var t = (console.log("ran"), 4);
  return [t, t + t];
}
function pair() {
  var n = 0, t = (n = 2, 4);
  return n + t;
}
function early() {
  function k() {
    return t;
  }
  var t = (console.log(k()), 4);
  return [t, k()];
}
function hoisted() {
  var t = (h(), 4);
  return t + 1;
  function h() {
    console.log("in", t);
  }
}
function zone() {
  let t = (f(), 1);
  function f() {
    try {
      console.log(t);
    } catch (e) {
      console.log("tdz");
    }
  }
  return t + t;
}
function loop() {
  for (var i = 0; i < 2; i++) {
    var t = (console.log(i), 5);
  }
  return t;
}
function branch(c) {
  if (c) var t = (console.log("c"), 1);
  return t;
}
var out = [];
let list = (out.push(0), 1);
console.log(plain(), pair(), early(), hoisted(), zone());
console.log(loop(), branch(0), branch(1), list + list, out);
```

## prints {"mode":"minify"}: code

```
function plain(){var t=(console.log("ran"),4);return[t,t+t]}function pair(){var n=0,t=(n=2,4);return n+t}function early(){function k(){return t}var t=(console.log(k()),4);return[t,k()]}function hoisted(){var t=(h(),4);return t+1;function h(){console.log("in",t)}}function zone(){let t=(f(),1);function f(){try{console.log(t)}catch(e){console.log("tdz")}}return t+t}function loop(){for(var i=0;i<2;i++){var t=(console.log(i),5)}return t}function branch(c){if(c)var t=(console.log("c"),1);return t}var out=[];let list=(out.push(0),1);console.log(plain(),pair(),early(),hoisted(),zone());console.log(loop(),branch(0),branch(1),list+list,out);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function branch(c){if(c)var t=(console.log("c"),1);return t}var out=[];out.push(0),console.log(function(){console.log("ran");return[4,8]}(),6,function(){function k(){return t}var t=(console.log(k()),4);return[t,k()]}(),function(){var t=(console.log("in",t),4);return t+1}(),function(){let t=(function(){try{console.log(t)}catch(e){console.log("tdz")}}(),1);return 2}()),console.log(function(){for(var i=0;i<2;i++)var t=(console.log(i),5);return t}(),branch(0),branch(1),2,out);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function plain(){console.log("ran");return[4,8]}function pair(){return 6}function early(){function k(){return t}var t=(console.log(k()),4);return[t,k()]}function hoisted(){var t=(console.log("in",t),4);return t+1}function zone(){let t=(function(){try{console.log(t)}catch(e){console.log("tdz")}}(),1);return 2}function loop(){for(var i=0;i<2;i++)var t=(console.log(i),5);return t}function branch(c){if(c)var t=(console.log("c"),1);return t}var out=[];let list=(out.push(0),1);console.log(plain(),pair(),early(),hoisted(),zone()),console.log(loop(),branch(0),branch(1),list+list,out);
```

## prints {"mode":"copy"}: code

```
function plain() {
	var t = (console.log("ran"), 4);
	return [t, t + t];
}
function pair() {
	var n = 0,
		t = ((n = 2), 4);
	return n + t;
}
function early() {
	function k() {
		return t;
	}
	var t = (console.log(k()), 4);
	return [t, k()];
}
function hoisted() {
	var t = (h(), 4);
	return t + 1;
	function h() {
		console.log("in", t);
	}
}
function zone() {
	let t = (f(), 1);
	function f() {
		try {
			console.log(t);
		} catch (e) {
			console.log("tdz");
		}
	}
	return t + t;
}
function loop() {
	for (var i = 0; i < 2; i++) {
		var t = (console.log(i), 5);
	}
	return t;
}
function branch(c) {
	if (c) var t = (console.log("c"), 1);
	return t;
}
var out = [];
let list = (out.push(0), 1);
console.log(plain(), pair(), early(), hoisted(), zone());
console.log(loop(), branch(0), branch(1), list + list, out);

```
