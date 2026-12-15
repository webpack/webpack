## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[16,19] name[20,21] ;[21,22] for[24,27] ([28,29] name[29,32] name[33,34] =[35,36] num[37,38] ;[38,39] name[40,41] </>/<=/>=[42,43] num[44,45] ;[45,46] name[47,48] ++/--[48,50] )[50,51] {[52,53] var[56,59] name[60,61] =[62,63] function[64,72] ([73,74] )[74,75] {[76,77] return[81,87] name[88,89] ;[89,90] }[93,94] ;[94,95] if[98,100] ([101,102] name[102,103] ==/!=/===/!==[104,106] num[107,108] )[108,109] name[110,111] =[112,113] ([114,115] )[115,116] =>[117,119] name[120,121] ([121,122] )[122,123] ;[123,124] }[126,127] name[129,136] .[136,137] name[137,140] ([140,141] name[141,142] ([142,143] )[143,144] )[144,145] ;[145,146] }[147,148] )[148,149] ([149,150] )[150,151] ;[151,152] ([153,154] function[154,162] ([163,164] )[164,165] {[166,167] var[169,172] name[173,175] =[176,177] [[178,179] ][179,180] ;[180,181] for[183,186] ([187,188] const[188,193] name[194,195] name[196,198] [[199,200] string[200,203|201,202]="a" ,[203,204] string[205,208|206,207]="b" ][208,209] )[209,210] {[211,212] var[215,218] name[219,220] =[221,222] function[223,231] ([232,233] )[233,234] {[235,236] return[240,246] name[247,248] ;[248,249] }[252,253] ;[253,254] name[257,259] .[259,260] name[260,264] ([264,265] ([265,266] )[266,267] =>[268,270] name[271,272] ([272,273] )[273,274] )[274,275] ;[275,276] }[278,279] name[281,288] .[288,289] name[289,292] ([292,293] name[293,295] .[295,296] name[296,299] ([299,300] ([300,301] name[301,302] )[302,303] =>[304,306] name[307,308] ([308,309] )[309,310] )[310,311] .[311,312] name[312,316] ([316,317] )[317,318] )[318,319] ;[319,320] }[321,322] )[322,323] ([323,324] )[324,325] ;[325,326] ([327,328] function[328,336] ([337,338] )[338,339] {[340,341] var[343,346] name[347,349] =[350,351] [[352,353] ][353,354] ;[354,355] var[357,360] name[361,362] =[363,364] num[365,366] ;[366,367] while[369,374] ([375,376] name[376,377] </>/<=/>=[378,379] num[380,381] )[381,382] {[383,384] name[387,390] name[391,392] =[393,394] name[395,396] ++/--[396,398] ;[398,399] var[402,405] name[406,407] =[408,409] function[410,418] ([419,420] )[420,421] {[422,423] return[427,433] name[434,435] ;[435,436] }[439,440] ;[440,441] name[444,446] .[446,447] name[447,451] ([451,452] ([452,453] )[453,454] =>[455,457] name[458,459] ([459,460] )[460,461] )[461,462] ;[462,463] }[465,466] name[468,475] .[475,476] name[476,479] ([479,480] name[480,482] .[482,483] name[483,486] ([486,487] ([487,488] name[488,489] )[489,490] =>[491,493] name[494,495] ([495,496] )[496,497] )[497,498] .[498,499] name[499,503] ([503,504] )[504,505] )[505,506] ;[506,507] }[508,509] )[509,510] ([510,511] )[511,512] ;[512,513] end=514
```

## parses: tree

```
Program[0,514] sourceType="module"
  body[0]: ExpressionStatement[0,152]
    expression: CallExpression[0,151]
      callee: FunctionExpression[1,148]
        body: BlockStatement[13,148]
          body[0]: VariableDeclaration[16,22] kind="var"
            declarations: VariableDeclarator[20,21]
              id: Identifier[20,21] name="g"
          body[1]: ForStatement[24,127]
            init: VariableDeclaration[29,38] kind="let"
              declarations: VariableDeclarator[33,38]
                id: Identifier[33,34] name="i"
                init: Literal[37,38] value=0 raw="0"
            test: BinaryExpression[40,45] operator="<"
              left: Identifier[40,41] name="i"
              right: Literal[44,45] value=2 raw="2"
            update: UpdateExpression[47,50] operator="++"
              argument: Identifier[47,48] name="i"
            body: BlockStatement[52,127]
              body[0]: VariableDeclaration[56,95] kind="var"
                declarations: VariableDeclarator[60,94]
                  id: Identifier[60,61] name="f"
                  init: FunctionExpression[64,94]
                    body: BlockStatement[76,94]
                      body: ReturnStatement[81,90]
                        argument: Identifier[88,89] name="i"
              body[1]: IfStatement[98,124]
                test: BinaryExpression[102,108] operator="=="
                  left: Identifier[102,103] name="i"
                  right: Literal[107,108] value=0 raw="0"
                consequent: ExpressionStatement[110,124]
                  expression: AssignmentExpression[110,123] operator="="
                    left: Identifier[110,111] name="g"
                    right: ArrowFunctionExpression[114,123] expression
                      body: CallExpression[120,123]
                        callee: Identifier[120,121] name="f"
          body[2]: ExpressionStatement[129,146]
            expression: CallExpression[129,145]
              callee: MemberExpression[129,140]
                object: Identifier[129,136] name="console"
                property: Identifier[137,140] name="log"
              arguments: CallExpression[141,144]
                callee: Identifier[141,142] name="g"
  body[1]: ExpressionStatement[153,326]
    expression: CallExpression[153,325]
      callee: FunctionExpression[154,322]
        body: BlockStatement[166,322]
          body[0]: VariableDeclaration[169,181] kind="var"
            declarations: VariableDeclarator[173,180]
              id: Identifier[173,175] name="gs"
              init: ArrayExpression[178,180]
          body[1]: ForOfStatement[183,279]
            left: VariableDeclaration[188,195] kind="const"
              declarations: VariableDeclarator[194,195]
                id: Identifier[194,195] name="s"
            right: ArrayExpression[199,209]
              elements[0]: Literal[200,203] value="a" raw="\"a\""
              elements[1]: Literal[205,208] value="b" raw="\"b\""
            body: BlockStatement[211,279]
              body[0]: VariableDeclaration[215,254] kind="var"
                declarations: VariableDeclarator[219,253]
                  id: Identifier[219,220] name="f"
                  init: FunctionExpression[223,253]
                    body: BlockStatement[235,253]
                      body: ReturnStatement[240,249]
                        argument: Identifier[247,248] name="s"
              body[1]: ExpressionStatement[257,276]
                expression: CallExpression[257,275]
                  callee: MemberExpression[257,264]
                    object: Identifier[257,259] name="gs"
                    property: Identifier[260,264] name="push"
                  arguments: ArrowFunctionExpression[265,274] expression
                    body: CallExpression[271,274]
                      callee: Identifier[271,272] name="f"
          body[2]: ExpressionStatement[281,320]
            expression: CallExpression[281,319]
              callee: MemberExpression[281,292]
                object: Identifier[281,288] name="console"
                property: Identifier[289,292] name="log"
              arguments: CallExpression[293,318]
                callee: MemberExpression[293,316]
                  object: CallExpression[293,311]
                    callee: MemberExpression[293,299]
                      object: Identifier[293,295] name="gs"
                      property: Identifier[296,299] name="map"
                    arguments: ArrowFunctionExpression[300,310] expression
                      params: Identifier[301,302] name="g"
                      body: CallExpression[307,310]
                        callee: Identifier[307,308] name="g"
                  property: Identifier[312,316] name="join"
  body[2]: ExpressionStatement[327,513]
    expression: CallExpression[327,512]
      callee: FunctionExpression[328,509]
        body: BlockStatement[340,509]
          body[0]: VariableDeclaration[343,355] kind="var"
            declarations: VariableDeclarator[347,354]
              id: Identifier[347,349] name="gs"
              init: ArrayExpression[352,354]
          body[1]: VariableDeclaration[357,367] kind="var"
            declarations: VariableDeclarator[361,366]
              id: Identifier[361,362] name="n"
              init: Literal[365,366] value=0 raw="0"
          body[2]: WhileStatement[369,466]
            test: BinaryExpression[376,381] operator="<"
              left: Identifier[376,377] name="n"
              right: Literal[380,381] value=2 raw="2"
            body: BlockStatement[383,466]
              body[0]: VariableDeclaration[387,399] kind="let"
                declarations: VariableDeclarator[391,398]
                  id: Identifier[391,392] name="s"
                  init: UpdateExpression[395,398] operator="++"
                    argument: Identifier[395,396] name="n"
              body[1]: VariableDeclaration[402,441] kind="var"
                declarations: VariableDeclarator[406,440]
                  id: Identifier[406,407] name="f"
                  init: FunctionExpression[410,440]
                    body: BlockStatement[422,440]
                      body: ReturnStatement[427,436]
                        argument: Identifier[434,435] name="s"
              body[2]: ExpressionStatement[444,463]
                expression: CallExpression[444,462]
                  callee: MemberExpression[444,451]
                    object: Identifier[444,446] name="gs"
                    property: Identifier[447,451] name="push"
                  arguments: ArrowFunctionExpression[452,461] expression
                    body: CallExpression[458,461]
                      callee: Identifier[458,459] name="f"
          body[3]: ExpressionStatement[468,507]
            expression: CallExpression[468,506]
              callee: MemberExpression[468,479]
                object: Identifier[468,475] name="console"
                property: Identifier[476,479] name="log"
              arguments: CallExpression[480,505]
                callee: MemberExpression[480,503]
                  object: CallExpression[480,498]
                    callee: MemberExpression[480,486]
                      object: Identifier[480,482] name="gs"
                      property: Identifier[483,486] name="map"
                    arguments: ArrowFunctionExpression[487,497] expression
                      params: Identifier[488,489] name="g"
                      body: CallExpression[494,497]
                        callee: Identifier[494,495] name="g"
                  property: Identifier[499,503] name="join"
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    var g;
    for (let i = 0; i < 2; i++) {
      var f =
        function() {
          return i;
        };
      if (i == 0) g = () => f();
    }
    console.log(g());
  }
)();
(
  function() {
    var gs = [];
    for (const s of ["a", "b"]) {
      var f =
        function() {
          return s;
        };
      gs.push(() => f());
    }
    console.log(gs.map(g => g()).join());
  }
)();
(
  function() {
    var gs = [];
    var n = 0;
    while (n < 2) {
      let s = n++;
      var f =
        function() {
          return s;
        };
      gs.push(() => f());
    }
    console.log(gs.map(g => g()).join());
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var g;for(let i=0;i<2;i++){var f=function(){return i};if(i==0)g=()=>f()}console.log(g())})();(function(){var gs=[];for(const s of["a","b"]){var f=function(){return s};gs.push(()=>f())}console.log(gs.map(g=>g()).join())})();(function(){var gs=[];var n=0;while(n<2){let s=n++;var f=function(){return s};gs.push(()=>f())}console.log(gs.map(g=>g()).join())})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(function(){var g;for(let i=0;i<2;i++){var f=function(){return i};i==0&&(g=()=>f())}console.log(g())})();(function(){var gs=[];for(let s of["a","b"]){var f=function(){return s};gs.push(()=>f())}console.log(gs.map(g=>g()).join())})();(function(){for(var gs=[],n=0;n<2;){let s=n++;var f=function(){return s};gs.push(()=>f())}console.log(gs.map(g=>g()).join())})();
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
(function(){var n;for(let f=0;f<2;f++){var o=function(){return f};f==0&&(n=()=>o())}console.log(n())})();(function(){var n=[];for(let f of["a","b"]){var o=function(){return f};n.push(()=>o())}console.log(n.map(n=>n()).join())})();(function(){for(var n=[],o=0;o<2;){let g=o++;var f=function(){return g};n.push(()=>f())}console.log(n.map(n=>n()).join())})();
```

## prints {"mode":"copy"}: code

```
(function () {
	var g;
	for (let i = 0; i < 2; i++) {
		var f = function () {
			return i;
		};
		if (i == 0) g = () => f();
	}
	console.log(g());
})();
(function () {
	var gs = [];
	for (const s of ["a", "b"]) {
		var f = function () {
			return s;
		};
		gs.push(() => f());
	}
	console.log(gs.map((g) => g()).join());
})();
(function () {
	var gs = [];
	var n = 0;
	while (n < 2) {
		let s = n++;
		var f = function () {
			return s;
		};
		gs.push(() => f());
	}
	console.log(gs.map((g) => g()).join());
})();

```
