## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] do[11,13] {[14,15] name[17,24] .[24,25] name[25,28] ([28,29] ([32,33] function[33,41] ([42,43] )[43,44] {[45,46] return[50,56] name[57,58] ?[59,60] string[61,67|62,66]="FAIL" :[68,69] ([70,71] name[71,72] =[73,74] string[75,81|76,80]="PASS" )[81,82] ;[82,83] try[87,90] {[91,92] name[97,98] =[99,100] num[101,102] ;[102,103] }[107,108] catch[109,114] ([115,116] name[116,117] )[117,118] {[119,120] var[125,128] name[129,130] ;[130,131] }[135,136] }[139,140] )[140,141] ([141,142] )[142,143] )[145,146] ;[146,147] }[148,149] while[150,155] ([156,157] name[157,158] ++/--[158,160] )[160,161] ;[161,162] function[164,172] name[173,174] ([174,175] name[175,176] )[176,177] {[178,179] return[181,187] [[188,189] typeof[189,195] name[196,197] ,[197,198] typeof[199,205] name[206,207] ,[207,208] typeof[209,215] name[216,217] ,[217,218] name[219,220] ][220,221] ;[221,222] if[224,226] ([227,228] name[228,229] )[229,230] {[231,232] var[235,238] name[239,240] =[241,242] num[243,244] ;[244,245] }[247,248] for[250,253] ([254,255] var[255,258] name[259,260] in[261,263] name[264,265] )[265,266] {[267,268] var[271,274] name[275,276] ;[276,277] }[279,280] while[282,287] ([288,289] name[289,290] )[290,291] var[292,295] name[296,297] ;[297,298] {[300,301] var[304,307] name[308,309] =[310,311] num[312,313] ;[313,314] }[316,317] }[318,319] name[320,327] .[327,328] name[328,331] ([331,332] name[332,333] ([333,334] num[334,335] )[335,336] )[336,337] ;[337,338] function[340,348] name[349,350] ([350,351] )[351,352] {[353,354] return[356,362] typeof[363,369] name[370,371] ;[371,372] if[374,376] ([377,378] name[378,379] )[379,380] {[381,382] function[385,393] name[394,395] ([395,396] )[396,397] {[398,399] }[399,400] }[402,403] }[404,405] name[406,413] .[413,414] name[414,417] ([417,418] name[418,419] ([419,420] )[420,421] )[421,422] ;[422,423] function[425,433] name[434,435] ([435,436] name[436,437] )[437,438] {[439,440] switch[442,448] ([449,450] name[450,451] )[451,452] {[453,454] case[457,461] num[462,463] :[463,464] throw[468,473] new[474,477] name[478,483] ([483,484] string[484,487|485,486]="x" )[487,488] ;[488,489] }[491,492] name[494,499] :[499,500] {[501,502] if[505,507] ([508,509] name[509,510] )[510,511] break[512,517] name[518,523] ;[523,524] try[527,530] {[531,532] name[536,537] ++/--[537,539] ;[539,540] }[543,544] catch[545,550] ([551,552] name[552,553] )[553,554] {[555,556] var[560,563] name[564,565] =[566,567] num[568,569] ;[569,570] }[573,574] }[576,577] return[579,585] [[586,587] name[587,588] ,[588,589] name[590,591] ][591,592] ;[592,593] }[594,595] name[596,603] .[603,604] name[604,607] ([607,608] name[608,609] ([609,610] num[610,611] )[611,612] )[612,613] ;[613,614] end=615
```

## parses: tree

```
Program[0,615] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="b"
      init: Literal[8,9] value=1 raw="1"
  body[1]: DoWhileStatement[11,162]
    body: BlockStatement[14,149]
      body: ExpressionStatement[17,147]
        expression: CallExpression[17,146]
          callee: MemberExpression[17,28]
            object: Identifier[17,24] name="console"
            property: Identifier[25,28] name="log"
          arguments: CallExpression[32,143]
            callee: FunctionExpression[33,140]
              body: BlockStatement[45,140]
                body[0]: ReturnStatement[50,83]
                  argument: ConditionalExpression[57,82]
                    test: Identifier[57,58] name="a"
                    consequent: Literal[61,67] value="FAIL" raw="\"FAIL\""
                    alternate: AssignmentExpression[71,81] operator="="
                      left: Identifier[71,72] name="a"
                      right: Literal[75,81] value="PASS" raw="\"PASS\""
                body[1]: TryStatement[87,136]
                  block: BlockStatement[91,108]
                    body: ExpressionStatement[97,103]
                      expression: AssignmentExpression[97,102] operator="="
                        left: Identifier[97,98] name="a"
                        right: Literal[101,102] value=2 raw="2"
                  handler: CatchClause[109,136]
                    param: Identifier[116,117] name="a"
                    body: BlockStatement[119,136]
                      body: VariableDeclaration[125,131] kind="var"
                        declarations: VariableDeclarator[129,130]
                          id: Identifier[129,130] name="a"
    test: UpdateExpression[157,160] operator="--"
      argument: Identifier[157,158] name="b"
  body[2]: FunctionDeclaration[164,319]
    id: Identifier[173,174] name="f"
    params: Identifier[175,176] name="x"
    body: BlockStatement[178,319]
      body[0]: ReturnStatement[181,222]
        argument: ArrayExpression[188,221]
          elements[0]: UnaryExpression[189,197] prefix operator="typeof"
            argument: Identifier[196,197] name="c"
          elements[1]: UnaryExpression[199,207] prefix operator="typeof"
            argument: Identifier[206,207] name="d"
          elements[2]: UnaryExpression[209,217] prefix operator="typeof"
            argument: Identifier[216,217] name="e"
          elements[3]: Identifier[219,220] name="x"
      body[1]: IfStatement[224,248]
        test: Identifier[228,229] name="x"
        consequent: BlockStatement[231,248]
          body: VariableDeclaration[235,245] kind="var"
            declarations: VariableDeclarator[239,244]
              id: Identifier[239,240] name="c"
              init: Literal[243,244] value=1 raw="1"
      body[2]: ForInStatement[250,280]
        left: VariableDeclaration[255,260] kind="var"
          declarations: VariableDeclarator[259,260]
            id: Identifier[259,260] name="d"
        right: Identifier[264,265] name="x"
        body: BlockStatement[267,280]
          body: VariableDeclaration[271,277] kind="var"
            declarations: VariableDeclarator[275,276]
              id: Identifier[275,276] name="e"
      body[3]: WhileStatement[282,298]
        test: Identifier[289,290] name="x"
        body: VariableDeclaration[292,298] kind="var"
          declarations: VariableDeclarator[296,297]
            id: Identifier[296,297] name="c"
      body[4]: BlockStatement[300,317]
        body: VariableDeclaration[304,314] kind="var"
          declarations: VariableDeclarator[308,313]
            id: Identifier[308,309] name="d"
            init: Literal[312,313] value=2 raw="2"
  body[3]: ExpressionStatement[320,338]
    expression: CallExpression[320,337]
      callee: MemberExpression[320,331]
        object: Identifier[320,327] name="console"
        property: Identifier[328,331] name="log"
      arguments: CallExpression[332,336]
        callee: Identifier[332,333] name="f"
        arguments: Literal[334,335] value=1 raw="1"
  body[4]: FunctionDeclaration[340,405]
    id: Identifier[349,350] name="g"
    body: BlockStatement[353,405]
      body[0]: ReturnStatement[356,372]
        argument: UnaryExpression[363,371] prefix operator="typeof"
          argument: Identifier[370,371] name="h"
      body[1]: IfStatement[374,403]
        test: Identifier[378,379] name="b"
        consequent: BlockStatement[381,403]
          body: FunctionDeclaration[385,400]
            id: Identifier[394,395] name="h"
            body: BlockStatement[398,400]
  body[5]: ExpressionStatement[406,423]
    expression: CallExpression[406,422]
      callee: MemberExpression[406,417]
        object: Identifier[406,413] name="console"
        property: Identifier[414,417] name="log"
      arguments: CallExpression[418,421]
        callee: Identifier[418,419] name="g"
  body[6]: FunctionDeclaration[425,595]
    id: Identifier[434,435] name="k"
    params: Identifier[436,437] name="n"
    body: BlockStatement[439,595]
      body[0]: SwitchStatement[442,492]
        discriminant: Identifier[450,451] name="n"
        cases: SwitchCase[457,489]
          test: Literal[462,463] value=1 raw="1"
          consequent: ThrowStatement[468,489]
            argument: NewExpression[474,488]
              callee: Identifier[478,483] name="Error"
              arguments: Literal[484,487] value="x" raw="\"x\""
      body[1]: LabeledStatement[494,577]
        label: Identifier[494,499] name="label"
        body: BlockStatement[501,577]
          body[0]: IfStatement[505,524]
            test: Identifier[509,510] name="n"
            consequent: BreakStatement[512,524]
              label: Identifier[518,523] name="label"
          body[1]: TryStatement[527,574]
            block: BlockStatement[531,544]
              body: ExpressionStatement[536,540]
                expression: UpdateExpression[536,539] operator="++"
                  argument: Identifier[536,537] name="n"
            handler: CatchClause[545,574]
              param: Identifier[552,553] name="n"
              body: BlockStatement[555,574]
                body: VariableDeclaration[560,570] kind="var"
                  declarations: VariableDeclarator[564,569]
                    id: Identifier[564,565] name="m"
                    init: Literal[568,569] value=3 raw="3"
      body[2]: ReturnStatement[579,593]
        argument: ArrayExpression[586,592]
          elements[0]: Identifier[587,588] name="n"
          elements[1]: Identifier[590,591] name="m"
  body[7]: ExpressionStatement[596,614]
    expression: CallExpression[596,613]
      callee: MemberExpression[596,607]
        object: Identifier[596,603] name="console"
        property: Identifier[604,607] name="log"
      arguments: CallExpression[608,612]
        callee: Identifier[608,609] name="k"
        arguments: Literal[610,611] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
var b = 1;
do {
  console.log(
    function () {
      return a ? "FAIL" : a = "PASS";
      try {
        a = 2;
      } catch (a) {
        var a;
      }
    }()
  );
} while (b--);

function f(x) {
  return [typeof c, typeof d, typeof e, x];
  if (x) {
    var c = 1;
  }
  for (var d in x) {
    var e;
  }
  while (x) var c;
  {
    var d = 2;
  }
}
console.log(f(1));

function g() {
  return typeof h;
  if (b) {
    function h() {}
  }
}
console.log(g());

function k(n) {
  switch (n) {
    case 1:
      throw new Error("x");
  }
  label: {
    if (n) break label;
    try {
      n++;
    } catch (n) {
      var m = 3;
    }
  }
  return [n, m];
}
console.log(k(2));
```

## prints {"mode":"minify"}: code

```
var b=1;do{console.log(function(){return a?"FAIL":a="PASS";try{a=2}catch(a){var a}}())}while(b--);function f(x){return[typeof c,typeof d,typeof e,x];if(x){var c=1}for(var d in x){var e}while(x)var c;{var d=2}}console.log(f(1));function g(){return typeof h;if(b){function h(){}}}console.log(g());function k(n){switch(n){case 1:throw new Error("x")}label:{if(n)break label;try{n++}catch(n){var m=3}}return[n,m]}console.log(k(2));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var b=1;do{console.log(function(){return a?"FAIL":"PASS";var a}())}while(b--);console.log(function(){return["undefined",typeof d,typeof e,1];var d,e}()),console.log(function(){return typeof h;var h}()),console.log(function(n){if(n===1)throw Error("x");if(!n)try{n++}catch(n){var m=3}return[n,m]}(2));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var b=1;do{console.log(function(){return a?"FAIL":"PASS";var a}())}while(b--);function f(x){return["undefined",typeof d,typeof e,x];var d,e}function g(){return typeof h;var h}function k(n){if(n===1)throw Error("x");if(!n)try{n++}catch(n){var m=3}return[n,m]}console.log(f(1)),console.log(g()),console.log(k(2));
```

## prints {"mode":"copy"}: code

```
var b = 1;
do {
	console.log(
		(function () {
			return a ? "FAIL" : (a = "PASS");
			try {
				a = 2;
			} catch (a) {
				var a;
			}
		})()
	);
} while (b--);

function f(x) {
	return [typeof c, typeof d, typeof e, x];
	if (x) {
		var c = 1;
	}
	for (var d in x) {
		var e;
	}
	while (x) var c;
	{
		var d = 2;
	}
}
console.log(f(1));

function g() {
	return typeof h;
	if (b) {
		function h() {}
	}
}
console.log(g());

function k(n) {
	switch (n) {
		case 1:
			throw new Error("x");
	}
	label: {
		if (n) break label;
		try {
			n++;
		} catch (n) {
			var m = 3;
		}
	}
	return [n, m];
}
console.log(k(2));

```
