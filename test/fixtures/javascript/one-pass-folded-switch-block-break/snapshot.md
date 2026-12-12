## tokenizes: tokens

```
comment[0,96|2,96|0,2]// var[97,100] name[101,104] =[105,106] [[107,108] ][108,109] ;[109,110] function[111,119] name[120,124] ([124,125] name[125,129] ,[129,130] name[131,136] )[136,137] {[138,139] name[141,144] .[144,145] name[145,149] ([149,150] name[150,154] )[154,155] ;[155,156] return[158,164] name[165,170] ;[170,171] }[172,173] function[174,182] name[183,187] ([187,188] name[188,192] )[192,193] {[194,195] switch[197,203] ([204,205] name[205,209] )[209,210] {[211,212] case[215,219] string[220,227|221,226]="async" :[227,228] {[229,230] const[234,239] name[240,242] =[243,244] name[245,249] ([249,250] string[250,257|251,256]="start" ,[257,258] num[259,260] )[260,261] ;[261,262] name[266,270] ([270,271] string[271,275|272,274]="id" +/-[276,277] name[278,280] )[280,281] ;[281,282] break[286,291] ;[291,292] }[295,296] case[299,303] string[304,310|305,309]="sync" :[310,311] name[315,319] ([319,320] string[320,327|321,326]="never" )[327,328] ;[328,329] }[331,332] name[334,338] ([338,339] string[339,346|340,345]="after" )[346,347] ;[347,348] }[349,350] name[351,355] ([355,356] string[356,363|357,362]="async" )[363,364] ;[364,365] function[366,374] name[375,383] ([383,384] )[384,385] {[386,387] switch[389,395] ([396,397] string[397,400|398,399]="a" )[400,401] {[402,403] case[406,410] string[411,414|412,413]="a" :[414,415] {[416,417] name[421,425] ([425,426] string[426,436|427,435]="returned" )[436,437] ;[437,438] return[442,448] num[449,450] ;[450,451] break[455,460] ;[460,461] }[464,465] }[467,468] name[470,474] ([474,475] string[475,486|476,485]="unreached" )[486,487] ;[487,488] }[489,490] function[491,499] name[500,506] ([506,507] )[507,508] {[509,510] var[512,515] name[516,517] =[518,519] num[520,521] ;[521,522] switch[524,530] ([531,532] string[532,535|533,534]="a" )[535,536] {[537,538] case[541,545] string[546,549|547,548]="a" :[549,550] {[551,552] for[556,559] ([560,561] ;[561,562] ;[562,563] )[563,564] {[565,566] if[571,573] ([574,575] ++/--[575,577] name[577,578] </>/<=/>=[579,580] num[581,582] )[582,583] break[584,589] ;[589,590] name[595,599] ([599,600] string[600,606|601,605]="loop" +/-[607,608] name[609,610] )[610,611] ;[611,612] }[616,617] name[621,625] ([625,626] string[626,638|627,637]="text break" )[638,639] ;[639,640] break[644,649] ;[649,650] }[653,654] }[656,657] return[659,665] name[666,667] ;[667,668] }[669,670] function[671,679] name[680,687] ([687,688] )[688,689] {[690,691] switch[693,699] ([700,701] string[701,704|702,703]="a" )[704,705] {[706,707] case[710,714] string[715,718|716,717]="a" :[718,719] {[720,721] name[725,730] :[730,731] {[732,733] name[738,742] ([742,743] string[743,752|744,751]="labeled" )[752,753] ;[753,754] break[759,764] name[765,770] ;[770,771] }[775,776] break[780,785] ;[785,786] }[789,790] }[792,793] name[795,799] ([799,800] string[800,815|801,814]="after labeled" )[815,816] ;[816,817] }[818,819] comment[820,884|822,884|820,822]// function[885,893] name[894,899] ([899,900] name[900,901] )[901,902] {[903,904] switch[906,912] ([913,914] string[914,917|915,916]="a" )[917,918] {[919,920] case[923,927] string[928,931|929,930]="a" :[931,932] {[933,934] if[938,940] ([941,942] name[942,943] )[943,944] break[945,950] ;[950,951] name[955,959] ([959,960] string[960,967|961,966]="early" )[967,968] ;[968,969] break[973,978] ;[978,979] }[982,983] }[985,986] }[987,988] name[989,996] .[996,997] name[997,1000] ([1000,1001] name[1001,1009] ([1009,1010] )[1010,1011] ,[1011,1012] name[1013,1019] ([1019,1020] )[1020,1021] ,[1021,1022] name[1023,1030] ([1030,1031] )[1031,1032] ,[1032,1033] name[1034,1039] ([1039,1040] num[1040,1041] )[1041,1042] ,[1042,1043] name[1044,1049] ([1049,1050] num[1050,1051] )[1051,1052] ,[1052,1053] name[1054,1057] )[1057,1058] ;[1058,1059] end=1060
```

## parses: tree

```
Program[0,1060] sourceType="module"
  body[0]: VariableDeclaration[97,110] kind="var"
    declarations: VariableDeclarator[101,109]
      id: Identifier[101,104] name="log"
      init: ArrayExpression[107,109]
  body[1]: FunctionDeclaration[111,173]
    id: Identifier[120,124] name="step"
    params[0]: Identifier[125,129] name="name"
    params[1]: Identifier[131,136] name="value"
    body: BlockStatement[138,173]
      body[0]: ExpressionStatement[141,156]
        expression: CallExpression[141,155]
          callee: MemberExpression[141,149]
            object: Identifier[141,144] name="log"
            property: Identifier[145,149] name="push"
          arguments: Identifier[150,154] name="name"
      body[1]: ReturnStatement[158,171]
        argument: Identifier[165,170] name="value"
  body[2]: FunctionDeclaration[174,350]
    id: Identifier[183,187] name="pick"
    params: Identifier[188,192] name="type"
    body: BlockStatement[194,350]
      body[0]: SwitchStatement[197,332]
        discriminant: Identifier[205,209] name="type"
        cases[0]: SwitchCase[215,296]
          test: Literal[220,227] value="async" raw="\"async\""
          consequent: BlockStatement[229,296]
            body[0]: VariableDeclaration[234,262] kind="const"
              declarations: VariableDeclarator[240,261]
                id: Identifier[240,242] name="id"
                init: CallExpression[245,261]
                  callee: Identifier[245,249] name="step"
                  arguments[0]: Literal[250,257] value="start" raw="\"start\""
                  arguments[1]: Literal[259,260] value=3 raw="3"
            body[1]: ExpressionStatement[266,282]
              expression: CallExpression[266,281]
                callee: Identifier[266,270] name="step"
                arguments: BinaryExpression[271,280] operator="+"
                  left: Literal[271,275] value="id" raw="\"id\""
                  right: Identifier[278,280] name="id"
            body[2]: BreakStatement[286,292]
        cases[1]: SwitchCase[299,329]
          test: Literal[304,310] value="sync" raw="\"sync\""
          consequent: ExpressionStatement[315,329]
            expression: CallExpression[315,328]
              callee: Identifier[315,319] name="step"
              arguments: Literal[320,327] value="never" raw="\"never\""
      body[1]: ExpressionStatement[334,348]
        expression: CallExpression[334,347]
          callee: Identifier[334,338] name="step"
          arguments: Literal[339,346] value="after" raw="\"after\""
  body[3]: ExpressionStatement[351,365]
    expression: CallExpression[351,364]
      callee: Identifier[351,355] name="pick"
      arguments: Literal[356,363] value="async" raw="\"async\""
  body[4]: FunctionDeclaration[366,490]
    id: Identifier[375,383] name="returned"
    body: BlockStatement[386,490]
      body[0]: SwitchStatement[389,468]
        discriminant: Literal[397,400] value="a" raw="\"a\""
        cases: SwitchCase[406,465]
          test: Literal[411,414] value="a" raw="\"a\""
          consequent: BlockStatement[416,465]
            body[0]: ExpressionStatement[421,438]
              expression: CallExpression[421,437]
                callee: Identifier[421,425] name="step"
                arguments: Literal[426,436] value="returned" raw="\"returned\""
            body[1]: ReturnStatement[442,451]
              argument: Literal[449,450] value=1 raw="1"
            body[2]: BreakStatement[455,461]
      body[1]: ExpressionStatement[470,488]
        expression: CallExpression[470,487]
          callee: Identifier[470,474] name="step"
          arguments: Literal[475,486] value="unreached" raw="\"unreached\""
  body[5]: FunctionDeclaration[491,670]
    id: Identifier[500,506] name="looped"
    body: BlockStatement[509,670]
      body[0]: VariableDeclaration[512,522] kind="var"
        declarations: VariableDeclarator[516,521]
          id: Identifier[516,517] name="n"
          init: Literal[520,521] value=0 raw="0"
      body[1]: SwitchStatement[524,657]
        discriminant: Literal[532,535] value="a" raw="\"a\""
        cases: SwitchCase[541,654]
          test: Literal[546,549] value="a" raw="\"a\""
          consequent: BlockStatement[551,654]
            body[0]: ForStatement[556,617]
              body: BlockStatement[565,617]
                body[0]: IfStatement[571,590]
                  test: BinaryExpression[575,582] operator=">"
                    left: UpdateExpression[575,578] prefix operator="++"
                      argument: Identifier[577,578] name="n"
                    right: Literal[581,582] value=2 raw="2"
                  consequent: BreakStatement[584,590]
                body[1]: ExpressionStatement[595,612]
                  expression: CallExpression[595,611]
                    callee: Identifier[595,599] name="step"
                    arguments: BinaryExpression[600,610] operator="+"
                      left: Literal[600,606] value="loop" raw="\"loop\""
                      right: Identifier[609,610] name="n"
            body[1]: ExpressionStatement[621,640]
              expression: CallExpression[621,639]
                callee: Identifier[621,625] name="step"
                arguments: Literal[626,638] value="text break" raw="\"text break\""
            body[2]: BreakStatement[644,650]
      body[2]: ReturnStatement[659,668]
        argument: Identifier[666,667] name="n"
  body[6]: FunctionDeclaration[671,819]
    id: Identifier[680,687] name="labeled"
    body: BlockStatement[690,819]
      body[0]: SwitchStatement[693,793]
        discriminant: Literal[701,704] value="a" raw="\"a\""
        cases: SwitchCase[710,790]
          test: Literal[715,718] value="a" raw="\"a\""
          consequent: BlockStatement[720,790]
            body[0]: LabeledStatement[725,776]
              label: Identifier[725,730] name="inner"
              body: BlockStatement[732,776]
                body[0]: ExpressionStatement[738,754]
                  expression: CallExpression[738,753]
                    callee: Identifier[738,742] name="step"
                    arguments: Literal[743,752] value="labeled" raw="\"labeled\""
                body[1]: BreakStatement[759,771]
                  label: Identifier[765,770] name="inner"
            body[1]: BreakStatement[780,786]
      body[1]: ExpressionStatement[795,817]
        expression: CallExpression[795,816]
          callee: Identifier[795,799] name="step"
          arguments: Literal[800,815] value="after labeled" raw="\"after labeled\""
  body[7]: FunctionDeclaration[885,988]
    id: Identifier[894,899] name="early"
    params: Identifier[900,901] name="x"
    body: BlockStatement[903,988]
      body: SwitchStatement[906,986]
        discriminant: Literal[914,917] value="a" raw="\"a\""
        cases: SwitchCase[923,983]
          test: Literal[928,931] value="a" raw="\"a\""
          consequent: BlockStatement[933,983]
            body[0]: IfStatement[938,951]
              test: Identifier[942,943] name="x"
              consequent: BreakStatement[945,951]
            body[1]: ExpressionStatement[955,969]
              expression: CallExpression[955,968]
                callee: Identifier[955,959] name="step"
                arguments: Literal[960,967] value="early" raw="\"early\""
            body[2]: BreakStatement[973,979]
  body[8]: ExpressionStatement[989,1059]
    expression: CallExpression[989,1058]
      callee: MemberExpression[989,1000]
        object: Identifier[989,996] name="console"
        property: Identifier[997,1000] name="log"
      arguments[0]: CallExpression[1001,1011]
        callee: Identifier[1001,1009] name="returned"
      arguments[1]: CallExpression[1013,1021]
        callee: Identifier[1013,1019] name="looped"
      arguments[2]: CallExpression[1023,1032]
        callee: Identifier[1023,1030] name="labeled"
      arguments[3]: CallExpression[1034,1042]
        callee: Identifier[1034,1039] name="early"
        arguments: Literal[1040,1041] value=0 raw="0"
      arguments[4]: CallExpression[1044,1052]
        callee: Identifier[1044,1049] name="early"
        arguments: Literal[1050,1051] value=1 raw="1"
      arguments[5]: Identifier[1054,1057] name="log"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function step(name, value) {
  log.push(name);
  return value;
}
function pick(type) {
  switch (type) {
    case "async":
    {
      const id = step("start", 3);
      step("id" + id);
      break;
    }
    case "sync":
    step("never");
  }
  step("after");
}
pick("async");
function returned() {
  switch ("a") {
    case "a":
    {
      step("returned");
      return 1;
      break;
    }
  }
  step("unreached");
}
function looped() {
  var n = 0;
  switch ("a") {
    case "a":
    {
      for (;;) {
        if (++n > 2) break;
        step("loop" + n);
      }
      step("text break");
      break;
    }
  }
  return n;
}
function labeled() {
  switch ("a") {
    case "a":
    {
      inner: {
        step("labeled");
        break inner;
      }
      break;
    }
  }
  step("after labeled");
}
function early(x) {
  switch ("a") {
    case "a":
    {
      if (x) break;
      step("early");
      break;
    }
  }
}
console.log(returned(), looped(), labeled(), early(0), early(1), log);
```

## prints {"mode":"minify"}: code

```
var log=[];function step(name,value){log.push(name);return value}function pick(type){switch(type){case"async":{const id=step("start",3);step("id"+id);break}case"sync":step("never")}step("after")}pick("async");function returned(){switch("a"){case"a":{step("returned");return 1;break}}step("unreached")}function looped(){var n=0;switch("a"){case"a":{for(;;){if(++n>2)break;step("loop"+n)}step("text break");break}}return n}function labeled(){switch("a"){case"a":{inner:{step("labeled");break inner}break}}step("after labeled")}function early(x){switch("a"){case"a":{if(x)break;step("early");break}}}console.log(returned(),looped(),labeled(),early(0),early(1),log);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function step(name,value){return log.push(name),value}function pick(type){switch(type){case"async":{let id=step("start",3);step("id"+id);break}case"sync":step("never")}step("after")}pick("async");function returned(){return step("returned"),1}function looped(){for(var n=0;!(++n>2);)step("loop"+n);step("text break");return n}function labeled(){step("labeled");step("after labeled")}function early(x){switch("a"){case"a":if(x)break;step("early")}}console.log(returned(),looped(),labeled(),early(0),early(1),log);
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":true}: code

```
var log=[];function step(e,a){return log.push(e),a}step("id"+step("start",3));step("after");function early(e){switch("a"){case"a":if(e)break;step("early")}}console.log(function(){return step("returned"),1}(),function(){for(var e=0;!(++e>2);)step("loop"+e);step("text break");return e}(),function(){step("labeled");step("after labeled")}(),early(0),early(1),log);
```

## prints {"mode":"copy"}: code

```
// A known `switch` whose matched case is a block ending in `break` prints the block without it.
var log = [];
function step(name, value) {
	log.push(name);
	return value;
}
function pick(type) {
	switch (type) {
		case "async": {
			const id = step("start", 3);
			step("id" + id);
			break;
		}
		case "sync":
			step("never");
	}
	step("after");
}
pick("async");
function returned() {
	switch ("a") {
		case "a": {
			step("returned");
			return 1;
			break;
		}
	}
	step("unreached");
}
function looped() {
	var n = 0;
	switch ("a") {
		case "a": {
			for (;;) {
				if (++n > 2) break;
				step("loop" + n);
			}
			step("text break");
			break;
		}
	}
	return n;
}
function labeled() {
	switch ("a") {
		case "a": {
			inner: {
				step("labeled");
				break inner;
			}
			break;
		}
	}
	step("after labeled");
}
// A `break` before the last statement still keeps the `switch`.
function early(x) {
	switch ("a") {
		case "a": {
			if (x) break;
			step("early");
			break;
		}
	}
}
console.log(returned(), looped(), labeled(), early(0), early(1), log);

```
