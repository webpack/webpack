## tokenizes: tokens

```
comment[0,76|2,76|0,2]// comment[77,127|79,127|77,79]// const[128,133] name[134,137] =[138,139] [[140,141] ][141,142] ;[142,143] const[144,149] name[150,154] =[155,156] ([157,158] name[158,163] )[163,164] =>[165,167] {[168,169] name[171,174] .[174,175] name[175,179] ([179,180] name[180,185] )[185,186] ;[186,187] return[189,195] name[196,201] %[202,203] num[204,205] ;[205,206] }[207,208] ;[208,209] function[210,218] name[219,225] ([225,226] name[226,227] ,[227,228] name[229,230] )[230,231] {[232,233] if[235,237] ([238,239] name[239,240] )[240,241] {[242,243] name[246,250] ([250,251] num[251,252] )[252,253] ;[253,254] return[257,263] ;[263,264] }[266,267] !/~[269,270] ([270,271] function[271,279] ([280,281] )[281,282] {[283,284] name[287,291] ([291,292] num[292,293] )[293,294] ;[294,295] if[298,300] ([301,302] name[302,303] )[303,304] name[305,309] ([309,310] num[310,311] )[311,312] ;[312,313] }[315,316] )[316,317] ([317,318] )[318,319] ;[319,320] }[321,322] function[323,331] name[332,337] ([337,338] name[338,339] ,[339,340] name[341,342] )[342,343] {[344,345] function[347,355] name[356,360] ([360,361] )[361,362] {[363,364] if[367,369] ([370,371] name[371,372] )[372,373] name[374,378] ([378,379] num[379,380] )[380,381] ;[381,382] }[384,385] if[387,389] ([390,391] name[391,392] )[392,393] {[394,395] name[398,402] ([402,403] num[403,404] )[404,405] ;[405,406] return[409,415] ;[415,416] }[418,419] name[421,425] ([425,426] )[426,427] ;[427,428] }[429,430] function[431,439] name[440,444] ([444,445] name[445,446] )[446,447] {[448,449] if[451,453] ([454,455] name[455,456] )[456,457] {[458,459] name[462,466] ([466,467] num[467,468] )[468,469] ;[469,470] return[473,479] ;[479,480] }[482,483] void[485,489] ([490,491] function[491,499] ([500,501] )[501,502] {[503,504] for[507,510] ([511,512] name[512,515] name[516,517] =[518,519] num[520,521] ;[521,522] name[523,524] </>/<=/>=[525,526] num[527,528] ;[528,529] name[530,531] ++/--[531,533] )[533,534] name[535,539] ([539,540] num[540,541] )[541,542] ;[542,543] }[545,546] )[546,547] ([547,548] )[548,549] ;[549,550] }[551,552] function[553,561] name[562,567] ([567,568] name[568,569] )[569,570] {[571,572] name[574,575] :[575,576] {[577,578] if[581,583] ([584,585] !/~[585,586] name[586,587] )[587,588] {[589,590] break[594,599] name[600,601] ;[601,602] }[605,606] !/~[609,610] ([610,611] function[611,619] ([620,621] )[621,622] {[623,624] name[628,632] ([632,633] num[633,634] )[634,635] ;[635,636] name[640,644] ([644,645] num[645,646] )[646,647] ;[647,648] }[651,652] )[652,653] ([653,654] )[654,655] ;[655,656] }[658,659] }[660,661] for[662,665] ([666,667] const[667,672] name[673,676] name[677,679] [[680,681] name[681,687] ,[687,688] name[689,694] ,[694,695] name[696,700] ,[700,701] name[702,707] ][707,708] )[708,709] {[710,711] name[713,716] ([716,717] num[717,718] ,[718,719] num[720,721] )[721,722] ;[722,723] name[725,728] ([728,729] num[729,730] ,[730,731] num[732,733] )[733,734] ;[734,735] name[737,740] ([740,741] num[741,742] ,[742,743] num[744,745] )[745,746] ;[746,747] name[749,752] .[752,753] name[753,757] ([757,758] string[758,761|759,760]="|" )[761,762] ;[762,763] }[764,765] name[766,773] .[773,774] name[774,777] ([777,778] name[778,781] .[781,782] name[782,786] ([786,787] string[787,789|788,788]="" )[789,790] )[790,791] ;[791,792] end=793
```

## parses: tree

```
Program[0,793] sourceType="module"
  body[0]: VariableDeclaration[128,143] kind="const"
    declarations: VariableDeclarator[134,142]
      id: Identifier[134,137] name="log"
      init: ArrayExpression[140,142]
  body[1]: VariableDeclaration[144,209] kind="const"
    declarations: VariableDeclarator[150,208]
      id: Identifier[150,154] name="note"
      init: ArrowFunctionExpression[157,208]
        params: Identifier[158,163] name="value"
        body: BlockStatement[168,208]
          body[0]: ExpressionStatement[171,187]
            expression: CallExpression[171,186]
              callee: MemberExpression[171,179]
                object: Identifier[171,174] name="log"
                property: Identifier[175,179] name="push"
              arguments: Identifier[180,185] name="value"
          body[1]: ReturnStatement[189,206]
            argument: BinaryExpression[196,205] operator="%"
              left: Identifier[196,201] name="value"
              right: Literal[204,205] value=3 raw="3"
  body[2]: FunctionDeclaration[210,322]
    id: Identifier[219,225] name="branch"
    params[0]: Identifier[226,227] name="a"
    params[1]: Identifier[229,230] name="b"
    body: BlockStatement[232,322]
      body[0]: IfStatement[235,267]
        test: Identifier[239,240] name="a"
        consequent: BlockStatement[242,267]
          body[0]: ExpressionStatement[246,254]
            expression: CallExpression[246,253]
              callee: Identifier[246,250] name="note"
              arguments: Literal[251,252] value=1 raw="1"
          body[1]: ReturnStatement[257,264]
      body[1]: ExpressionStatement[269,320]
        expression: UnaryExpression[269,319] prefix operator="!"
          argument: CallExpression[270,319]
            callee: FunctionExpression[271,316]
              body: BlockStatement[283,316]
                body[0]: ExpressionStatement[287,295]
                  expression: CallExpression[287,294]
                    callee: Identifier[287,291] name="note"
                    arguments: Literal[292,293] value=2 raw="2"
                body[1]: IfStatement[298,313]
                  test: Identifier[302,303] name="b"
                  consequent: ExpressionStatement[305,313]
                    expression: CallExpression[305,312]
                      callee: Identifier[305,309] name="note"
                      arguments: Literal[310,311] value=3 raw="3"
  body[3]: FunctionDeclaration[323,430]
    id: Identifier[332,337] name="named"
    params[0]: Identifier[338,339] name="a"
    params[1]: Identifier[341,342] name="b"
    body: BlockStatement[344,430]
      body[0]: FunctionDeclaration[347,385]
        id: Identifier[356,360] name="rest"
        body: BlockStatement[363,385]
          body: IfStatement[367,382]
            test: Identifier[371,372] name="b"
            consequent: ExpressionStatement[374,382]
              expression: CallExpression[374,381]
                callee: Identifier[374,378] name="note"
                arguments: Literal[379,380] value=5 raw="5"
      body[1]: IfStatement[387,419]
        test: Identifier[391,392] name="a"
        consequent: BlockStatement[394,419]
          body[0]: ExpressionStatement[398,406]
            expression: CallExpression[398,405]
              callee: Identifier[398,402] name="note"
              arguments: Literal[403,404] value=4 raw="4"
          body[1]: ReturnStatement[409,416]
      body[2]: ExpressionStatement[421,428]
        expression: CallExpression[421,427]
          callee: Identifier[421,425] name="rest"
  body[4]: FunctionDeclaration[431,552]
    id: Identifier[440,444] name="loop"
    params: Identifier[445,446] name="a"
    body: BlockStatement[448,552]
      body[0]: IfStatement[451,483]
        test: Identifier[455,456] name="a"
        consequent: BlockStatement[458,483]
          body[0]: ExpressionStatement[462,470]
            expression: CallExpression[462,469]
              callee: Identifier[462,466] name="note"
              arguments: Literal[467,468] value=6 raw="6"
          body[1]: ReturnStatement[473,480]
      body[1]: ExpressionStatement[485,550]
        expression: UnaryExpression[485,549] prefix operator="void"
          argument: CallExpression[490,549]
            callee: FunctionExpression[491,546]
              body: BlockStatement[503,546]
                body: ForStatement[507,543]
                  init: VariableDeclaration[512,521] kind="let"
                    declarations: VariableDeclarator[516,521]
                      id: Identifier[516,517] name="i"
                      init: Literal[520,521] value=0 raw="0"
                  test: BinaryExpression[523,528] operator="<"
                    left: Identifier[523,524] name="i"
                    right: Literal[527,528] value=2 raw="2"
                  update: UpdateExpression[530,533] operator="++"
                    argument: Identifier[530,531] name="i"
                  body: ExpressionStatement[535,543]
                    expression: CallExpression[535,542]
                      callee: Identifier[535,539] name="note"
                      arguments: Literal[540,541] value=7 raw="7"
  body[5]: FunctionDeclaration[553,661]
    id: Identifier[562,567] name="label"
    params: Identifier[568,569] name="a"
    body: BlockStatement[571,661]
      body: LabeledStatement[574,659]
        label: Identifier[574,575] name="x"
        body: BlockStatement[577,659]
          body[0]: IfStatement[581,606]
            test: UnaryExpression[585,587] prefix operator="!"
              argument: Identifier[586,587] name="a"
            consequent: BlockStatement[589,606]
              body: BreakStatement[594,602]
                label: Identifier[600,601] name="x"
          body[1]: ExpressionStatement[609,656]
            expression: UnaryExpression[609,655] prefix operator="!"
              argument: CallExpression[610,655]
                callee: FunctionExpression[611,652]
                  body: BlockStatement[623,652]
                    body[0]: ExpressionStatement[628,636]
                      expression: CallExpression[628,635]
                        callee: Identifier[628,632] name="note"
                        arguments: Literal[633,634] value=8 raw="8"
                    body[1]: ExpressionStatement[640,648]
                      expression: CallExpression[640,647]
                        callee: Identifier[640,644] name="note"
                        arguments: Literal[645,646] value=9 raw="9"
  body[6]: ForOfStatement[662,765]
    left: VariableDeclaration[667,676] kind="const"
      declarations: VariableDeclarator[673,676]
        id: Identifier[673,676] name="run"
    right: ArrayExpression[680,708]
      elements[0]: Identifier[681,687] name="branch"
      elements[1]: Identifier[689,694] name="named"
      elements[2]: Identifier[696,700] name="loop"
      elements[3]: Identifier[702,707] name="label"
    body: BlockStatement[710,765]
      body[0]: ExpressionStatement[713,723]
        expression: CallExpression[713,722]
          callee: Identifier[713,716] name="run"
          arguments[0]: Literal[717,718] value=0 raw="0"
          arguments[1]: Literal[720,721] value=1 raw="1"
      body[1]: ExpressionStatement[725,735]
        expression: CallExpression[725,734]
          callee: Identifier[725,728] name="run"
          arguments[0]: Literal[729,730] value=1 raw="1"
          arguments[1]: Literal[732,733] value=1 raw="1"
      body[2]: ExpressionStatement[737,747]
        expression: CallExpression[737,746]
          callee: Identifier[737,740] name="run"
          arguments[0]: Literal[741,742] value=0 raw="0"
          arguments[1]: Literal[744,745] value=0 raw="0"
      body[3]: ExpressionStatement[749,763]
        expression: CallExpression[749,762]
          callee: MemberExpression[749,757]
            object: Identifier[749,752] name="log"
            property: Identifier[753,757] name="push"
          arguments: Literal[758,761] value="|" raw="\"|\""
  body[7]: ExpressionStatement[766,792]
    expression: CallExpression[766,791]
      callee: MemberExpression[766,777]
        object: Identifier[766,773] name="console"
        property: Identifier[774,777] name="log"
      arguments: CallExpression[778,790]
        callee: MemberExpression[778,786]
          object: Identifier[778,781] name="log"
          property: Identifier[782,786] name="join"
        arguments: Literal[787,789] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
const log = [];
const note = (value) => {
  log.push(value);
  return value % 3;
};
function branch(a, b) {
  if (a) {
    note(1);
    return;
  }
  !function () {
    note(2);
    if (b) note(3);
  }();
}
function named(a, b) {
  function rest() {
    if (b) note(5);
  }
  if (a) {
    note(4);
    return;
  }
  rest();
}
function loop(a) {
  if (a) {
    note(6);
    return;
  }
  void function () {
    for (let i = 0; i < 2; i++) note(7);
  }();
}
function label(a) {
  x: {
    if (!a) {
      break x;
    }
    !function () {
      note(8);
      note(9);
    }();
  }
}
for (const run of [branch, named, loop, label]) {
  run(0, 1);
  run(1, 1);
  run(0, 0);
  log.push("|");
}
console.log(log.join(""));
```

## prints {"mode":"minify"}: code

```
const log=[];const note=value=>{log.push(value);return value%3};function branch(a,b){if(a){note(1);return}!function(){note(2);if(b)note(3)}()}function named(a,b){function rest(){if(b)note(5)}if(a){note(4);return}rest()}function loop(a){if(a){note(6);return}void function(){for(let i=0;i<2;i++)note(7)}()}function label(a){x:{if(!a){break x}!function(){note(8);note(9)}()}}for(const run of[branch,named,loop,label]){run(0,1);run(1,1);run(0,0);log.push("|")}console.log(log.join(""));
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{}}: code

```
const log=[],note=n=>(log.push(n),n%3);function branch(n,o){if(n)note(1);else note(2),o&&note(3)}function named(n,o){if(n)note(4);else if(o)note(5)}function loop(n){if(n)note(6);else for(let n=0;n<2;n++)note(7)}function label(n){n&&(note(8),note(9))}for(let n of[branch,named,loop,label])n(0,1),n(1,1),n(0,0),log.push("|");console.log(log.join(""));
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
let n=[],o=o=>(n.push(o),o%3);for(let e of[function(n,t){if(n)o(1);else o(2),t&&o(3)},function(n,t){if(n)o(4);else t&&o(5)},function(n){if(n)o(6);else for(let n=0;n<2;n++)o(7)},function(n){n&&(o(8),o(9))}])e(0,1),e(1,1),e(0,0),n.push("|");console.log(n.join(""));
```

## prints {"mode":"minify","sourceType":"script","compress":{"conditionals":false},"mangle":false}: code

```
const log=[],note=value=>(log.push(value),value%3);function branch(a,b){if(a)note(1);else note(2),b&&note(3)}function named(a,b){if(a)note(4);else if(b)note(5)}function loop(a){if(a)note(6);else for(let i=0;i<2;i++)note(7)}function label(a){a&&(note(8),note(9))}for(let run of[branch,named,loop,label])run(0,1),run(1,1),run(0,0),log.push("|");console.log(log.join(""));
```

## prints {"mode":"copy"}: code

```
// What follows an `if` that leaves is its `else`, also where that is a call
// whose function's statements print in its place.
const log = [];
const note = (value) => {
	log.push(value);
	return value % 3;
};
function branch(a, b) {
	if (a) {
		note(1);
		return;
	}
	!(function () {
		note(2);
		if (b) note(3);
	})();
}
function named(a, b) {
	function rest() {
		if (b) note(5);
	}
	if (a) {
		note(4);
		return;
	}
	rest();
}
function loop(a) {
	if (a) {
		note(6);
		return;
	}
	void (function () {
		for (let i = 0; i < 2; i++) note(7);
	})();
}
function label(a) {
	x: {
		if (!a) {
			break x;
		}
		!(function () {
			note(8);
			note(9);
		})();
	}
}
for (const run of [branch, named, loop, label]) {
	run(0, 1);
	run(1, 1);
	run(0, 0);
	log.push("|");
}
console.log(log.join(""));

```
