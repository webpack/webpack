## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] [[12,13] ][13,14] ;[14,15] function[16,24] name[25,30] ([30,31] name[31,36] )[36,37] {[38,39] switch[41,47] ([48,49] num[49,50] )[50,51] {[52,53] case[56,60] num[61,62] :[62,63] const[67,72] name[73,79] =[80,81] num[82,83] ;[83,84] default[87,94] :[94,95] switch[99,105] ([106,107] name[107,112] )[112,113] {[114,115] case[120,124] num[125,126] :[126,127] name[133,136] .[136,137] name[137,141] ([141,142] string[142,148|143,147]="zero" )[148,149] ;[149,150] default[155,162] :[162,163] ++/--[169,171] name[171,176] ;[176,177] }[181,182] }[184,185] return[187,193] name[194,199] ;[199,200] }[201,202] function[203,211] name[212,218] ([218,219] name[219,224] )[224,225] {[226,227] switch[229,235] ([236,237] num[237,238] )[238,239] {[240,241] case[244,248] num[249,250] :[250,251] const[255,260] name[261,265] =[266,267] [[268,269] name[269,274] ][274,275] ;[275,276] name[280,284] .[284,285] name[285,289] ([289,290] name[290,294] .[294,295] name[295,301] )[301,302] ;[302,303] name[307,310] .[310,311] name[311,315] ([315,316] name[316,320] )[320,321] ;[321,322] default[325,332] :[332,333] switch[337,343] ([344,345] name[345,350] )[350,351] {[352,353] case[358,362] num[363,364] :[364,365] name[371,374] .[374,375] name[375,379] ([379,380] string[380,386|381,385]="zero" )[386,387] ;[387,388] default[393,400] :[400,401] name[407,410] .[410,411] name[411,415] ([415,416] string[416,422|417,421]="rest" )[422,423] ;[423,424] }[428,429] }[431,432] }[433,434] name[435,442] .[442,443] name[443,446] ([446,447] name[447,452] ([452,453] num[453,454] )[454,455] ,[455,456] name[457,462] ([462,463] num[463,464] )[464,465] )[465,466] ;[466,467] name[468,474] ([474,475] num[475,476] )[476,477] ;[477,478] name[479,485] ([485,486] num[486,487] )[487,488] ;[488,489] name[490,497] .[497,498] name[498,501] ([501,502] name[502,505] .[505,506] name[506,510] ([510,511] )[511,512] )[512,513] ;[513,514] function[515,523] name[524,530] ([530,531] name[531,536] ,[536,537] name[538,542] )[542,543] {[544,545] switch[547,553] ([554,555] num[555,556] )[556,557] {[558,559] case[562,566] num[567,568] :[568,569] const[573,578] name[579,585] =[586,587] num[588,589] ;[589,590] if[594,596] ([597,598] name[598,603] )[603,604] switch[609,615] ([616,617] num[617,618] )[618,619] {[620,621] case[627,631] num[632,633] :[633,634] default[640,647] :[647,648] return[655,661] string[662,668|663,667]="left" ;[668,669] }[674,675] else[679,683] name[684,688] ([688,689] )[689,690] ;[690,691] default[694,701] :[701,702] }[704,705] return[707,713] string[714,722|715,721]="stayed" ;[722,723] }[724,725] name[726,733] .[733,734] name[734,737] ([737,738] name[738,744] ([744,745] num[745,746] )[746,747] ,[747,748] name[749,755] ([755,756] num[756,757] ,[757,758] ([759,760] )[760,761] =>[762,764] name[765,772] .[772,773] name[773,776] ([776,777] string[777,785|778,784]="called" )[785,786] )[786,787] )[787,788] ;[788,789] end=790
```

## parses: tree

```
Program[0,790] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="log"
      init: ArrayExpression[12,14]
  body[1]: FunctionDeclaration[16,202]
    id: Identifier[25,30] name="falls"
    params: Identifier[31,36] name="count"
    body: BlockStatement[38,202]
      body[0]: SwitchStatement[41,185]
        discriminant: Literal[49,50] value=2 raw="2"
        cases[0]: SwitchCase[56,84]
          test: Literal[61,62] value=2 raw="2"
          consequent: VariableDeclaration[67,84] kind="const"
            declarations: VariableDeclarator[73,83]
              id: Identifier[73,79] name="unread"
              init: Literal[82,83] value=0 raw="0"
        cases[1]: SwitchCase[87,182]
          consequent: SwitchStatement[99,182]
            discriminant: Identifier[107,112] name="count"
            cases[0]: SwitchCase[120,150]
              test: Literal[125,126] value=0 raw="0"
              consequent: ExpressionStatement[133,150]
                expression: CallExpression[133,149]
                  callee: MemberExpression[133,141]
                    object: Identifier[133,136] name="log"
                    property: Identifier[137,141] name="push"
                  arguments: Literal[142,148] value="zero" raw="\"zero\""
            cases[1]: SwitchCase[155,177]
              consequent: ExpressionStatement[169,177]
                expression: UpdateExpression[169,176] prefix operator="--"
                  argument: Identifier[171,176] name="count"
      body[1]: ReturnStatement[187,200]
        argument: Identifier[194,199] name="count"
  body[2]: FunctionDeclaration[203,434]
    id: Identifier[212,218] name="scoped"
    params: Identifier[219,224] name="count"
    body: BlockStatement[226,434]
      body: SwitchStatement[229,432]
        discriminant: Literal[237,238] value=2 raw="2"
        cases[0]: SwitchCase[244,322]
          test: Literal[249,250] value=2 raw="2"
          consequent[0]: VariableDeclaration[255,276] kind="const"
            declarations: VariableDeclarator[261,275]
              id: Identifier[261,265] name="list"
              init: ArrayExpression[268,275]
                elements: Identifier[269,274] name="count"
          consequent[1]: ExpressionStatement[280,303]
            expression: CallExpression[280,302]
              callee: MemberExpression[280,289]
                object: Identifier[280,284] name="list"
                property: Identifier[285,289] name="push"
              arguments: MemberExpression[290,301]
                object: Identifier[290,294] name="list"
                property: Identifier[295,301] name="length"
          consequent[2]: ExpressionStatement[307,322]
            expression: CallExpression[307,321]
              callee: MemberExpression[307,315]
                object: Identifier[307,310] name="log"
                property: Identifier[311,315] name="push"
              arguments: Identifier[316,320] name="list"
        cases[1]: SwitchCase[325,429]
          consequent: SwitchStatement[337,429]
            discriminant: Identifier[345,350] name="count"
            cases[0]: SwitchCase[358,388]
              test: Literal[363,364] value=0 raw="0"
              consequent: ExpressionStatement[371,388]
                expression: CallExpression[371,387]
                  callee: MemberExpression[371,379]
                    object: Identifier[371,374] name="log"
                    property: Identifier[375,379] name="push"
                  arguments: Literal[380,386] value="zero" raw="\"zero\""
            cases[1]: SwitchCase[393,424]
              consequent: ExpressionStatement[407,424]
                expression: CallExpression[407,423]
                  callee: MemberExpression[407,415]
                    object: Identifier[407,410] name="log"
                    property: Identifier[411,415] name="push"
                  arguments: Literal[416,422] value="rest" raw="\"rest\""
  body[3]: ExpressionStatement[435,467]
    expression: CallExpression[435,466]
      callee: MemberExpression[435,446]
        object: Identifier[435,442] name="console"
        property: Identifier[443,446] name="log"
      arguments[0]: CallExpression[447,455]
        callee: Identifier[447,452] name="falls"
        arguments: Literal[453,454] value=0 raw="0"
      arguments[1]: CallExpression[457,465]
        callee: Identifier[457,462] name="falls"
        arguments: Literal[463,464] value=3 raw="3"
  body[4]: ExpressionStatement[468,478]
    expression: CallExpression[468,477]
      callee: Identifier[468,474] name="scoped"
      arguments: Literal[475,476] value=0 raw="0"
  body[5]: ExpressionStatement[479,489]
    expression: CallExpression[479,488]
      callee: Identifier[479,485] name="scoped"
      arguments: Literal[486,487] value=1 raw="1"
  body[6]: ExpressionStatement[490,514]
    expression: CallExpression[490,513]
      callee: MemberExpression[490,501]
        object: Identifier[490,497] name="console"
        property: Identifier[498,501] name="log"
      arguments: CallExpression[502,512]
        callee: MemberExpression[502,510]
          object: Identifier[502,505] name="log"
          property: Identifier[506,510] name="join"
  body[7]: FunctionDeclaration[515,725]
    id: Identifier[524,530] name="leaves"
    params[0]: Identifier[531,536] name="value"
    params[1]: Identifier[538,542] name="call"
    body: BlockStatement[544,725]
      body[0]: SwitchStatement[547,705]
        discriminant: Literal[555,556] value=2 raw="2"
        cases[0]: SwitchCase[562,691]
          test: Literal[567,568] value=2 raw="2"
          consequent[0]: VariableDeclaration[573,590] kind="const"
            declarations: VariableDeclarator[579,589]
              id: Identifier[579,585] name="unread"
              init: Literal[588,589] value=1 raw="1"
          consequent[1]: IfStatement[594,691]
            test: Identifier[598,603] name="value"
            consequent: SwitchStatement[609,675]
              discriminant: Literal[617,618] value=1 raw="1"
              cases[0]: SwitchCase[627,634]
                test: Literal[632,633] value=1 raw="1"
              cases[1]: SwitchCase[640,669]
                consequent: ReturnStatement[655,669]
                  argument: Literal[662,668] value="left" raw="\"left\""
            alternate: ExpressionStatement[684,691]
              expression: CallExpression[684,690]
                callee: Identifier[684,688] name="call"
        cases[1]: SwitchCase[694,702]
      body[1]: ReturnStatement[707,723]
        argument: Literal[714,722] value="stayed" raw="\"stayed\""
  body[8]: ExpressionStatement[726,789]
    expression: CallExpression[726,788]
      callee: MemberExpression[726,737]
        object: Identifier[726,733] name="console"
        property: Identifier[734,737] name="log"
      arguments[0]: CallExpression[738,747]
        callee: Identifier[738,744] name="leaves"
        arguments: Literal[745,746] value=1 raw="1"
      arguments[1]: CallExpression[749,787]
        callee: Identifier[749,755] name="leaves"
        arguments[0]: Literal[756,757] value=0 raw="0"
        arguments[1]: ArrowFunctionExpression[759,786] expression
          body: CallExpression[765,786]
            callee: MemberExpression[765,776]
              object: Identifier[765,772] name="console"
              property: Identifier[773,776] name="log"
            arguments: Literal[777,785] value="called" raw="\"called\""
```

## prints {"mode":"beautify"}: code

```
const log = [];
function falls(count) {
  switch (2) {
    case 2:
      const unread = 0;
    default:
      switch (count) {
        case 0:
          log.push("zero");
        default:
          --count;
      }
  }
  return count;
}
function scoped(count) {
  switch (2) {
    case 2:
      const list = [count];
      list.push(list.length);
      log.push(list);
    default:
      switch (count) {
        case 0:
          log.push("zero");
        default:
          log.push("rest");
      }
  }
}
console.log(falls(0), falls(3));
scoped(0);
scoped(1);
console.log(log.join());
function leaves(value, call) {
  switch (2) {
    case 2:
      const unread = 1;
      if (value) switch (1) {
        case 1:
        default:
          return "left";
      } else call();
    default:
  }
  return "stayed";
}
console.log(leaves(1), leaves(0, () => console.log("called")));
```

## prints {"mode":"minify"}: code

```
const log=[];function falls(count){switch(2){case 2:const unread=0;default:switch(count){case 0:log.push("zero");default:--count}}return count}function scoped(count){switch(2){case 2:const list=[count];list.push(list.length);log.push(list);default:switch(count){case 0:log.push("zero");default:log.push("rest")}}}console.log(falls(0),falls(3));scoped(0);scoped(1);console.log(log.join());function leaves(value,call){switch(2){case 2:const unread=1;if(value)switch(1){case 1:default:return"left"}else call();default:}return"stayed"}console.log(leaves(1),leaves(0,()=>console.log("called")));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[];function falls(count){return count===0&&log.push("zero"),--count,count}function scoped(count){{let list=[count];list.push(list.length),log.push(list),count===0&&log.push("zero"),log.push("rest")}}console.log(falls(0),falls(3)),scoped(0),scoped(1),console.log(log.join());function leaves(value,call){if(value)return"left";call();return"stayed"}console.log(leaves(1),leaves(0,()=>console.log("called")));
```

## prints {"mode":"copy"}: code

```
const log = [];
function falls(count) {
	switch (2) {
		case 2:
			const unread = 0;
		default:
			switch (count) {
				case 0:
					log.push("zero");
				default:
					--count;
			}
	}
	return count;
}
function scoped(count) {
	switch (2) {
		case 2:
			const list = [count];
			list.push(list.length);
			log.push(list);
		default:
			switch (count) {
				case 0:
					log.push("zero");
				default:
					log.push("rest");
			}
	}
}
console.log(falls(0), falls(3));
scoped(0);
scoped(1);
console.log(log.join());
function leaves(value, call) {
	switch (2) {
		case 2:
			const unread = 1;
			if (value)
				switch (1) {
					case 1:
					default:
						return "left";
				}
			else call();
		default:
	}
	return "stayed";
}
console.log(leaves(1), leaves(0, () => console.log("called")));

```
