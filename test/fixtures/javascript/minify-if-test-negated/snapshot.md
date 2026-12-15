## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,28] ([28,29] name[29,30] ,[30,31] name[32,33] ,[33,34] name[35,36] ,[36,37] name[38,39] ,[39,40] name[41,42] ,[42,43] name[44,45] )[45,46] {[47,48] if[50,52] ([53,54] !/~[54,55] ([55,56] ([56,57] name[57,58] ==/!=/===/!==[59,61] name[62,63] ||[64,66] name[67,68] ==/!=/===/!==[69,71] name[72,73] )[73,74] &&[75,77] name[78,79] ==/!=/===/!==[80,82] name[83,84] )[84,85] )[85,86] throw[87,92] new[93,96] name[97,102] ([102,103] string[103,109|104,108]="none" )[109,110] ;[110,111] name[113,116] .[116,117] name[117,121] ([121,122] string[122,129|123,128]="equal" )[129,130] ;[130,131] }[132,133] function[134,142] name[143,148] ([148,149] name[149,150] ,[150,151] name[152,153] )[153,154] {[155,156] if[158,160] ([161,162] !/~[162,163] ([163,164] typeof[164,170] name[171,172] </>/<=/>=[173,174] string[175,178|176,177]="u" &&[179,181] !/~[182,183] name[183,184] )[184,185] )[185,186] throw[187,192] new[193,196] name[197,202] ([202,203] string[203,210|204,209]="typed" )[210,211] ;[211,212] name[214,217] .[217,218] name[218,222] ([222,223] string[223,230|224,229]="typed" )[230,231] ;[231,232] }[233,234] function[235,243] name[244,251] ([251,252] name[252,253] ,[253,254] name[255,256] )[256,257] {[258,259] if[261,263] ([264,265] !/~[265,266] ([266,267] name[267,268] .[268,269] name[269,270] &&[271,273] !/~[274,275] name[275,276] )[276,277] )[277,278] throw[279,284] new[285,288] name[289,294] ([294,295] string[295,304|296,303]="chained" )[304,305] ;[305,306] name[308,311] .[311,312] name[312,316] ([316,317] string[317,326|318,325]="chained" )[326,327] ;[327,328] }[329,330] function[331,339] name[340,347] ([347,348] name[348,350] )[350,351] {[352,353] try[355,358] {[359,360] name[363,365] ([365,366] )[366,367] ;[367,368] }[370,371] catch[372,377] ([378,379] name[379,384] )[384,385] {[386,387] name[390,393] .[393,394] name[394,398] ([398,399] name[399,404] .[404,405] name[405,412] )[412,413] ;[413,414] }[416,417] }[418,419] name[420,427] ([427,428] function[428,436] ([437,438] )[438,439] {[440,441] name[443,448] ([448,449] num[449,450] ,[450,451] num[452,453] ,[453,454] num[455,456] ,[456,457] num[458,459] ,[459,460] num[461,462] ,[462,463] num[464,465] )[465,466] ;[466,467] }[468,469] )[469,470] ;[470,471] name[472,479] ([479,480] function[480,488] ([489,490] )[490,491] {[492,493] name[495,500] ([500,501] num[501,502] ,[502,503] num[504,505] ,[505,506] num[507,508] ,[508,509] num[510,511] ,[511,512] num[513,514] ,[514,515] num[516,517] )[517,518] ;[518,519] }[520,521] )[521,522] ;[522,523] name[524,531] ([531,532] function[532,540] ([541,542] )[542,543] {[544,545] name[547,552] ([552,553] num[553,554] ,[554,555] num[556,557] )[557,558] ;[558,559] }[560,561] )[561,562] ;[562,563] name[564,571] ([571,572] function[572,580] ([581,582] )[582,583] {[584,585] name[587,592] ([592,593] name[593,602] ,[602,603] num[604,605] )[605,606] ;[606,607] }[608,609] )[609,610] ;[610,611] name[612,619] ([619,620] function[620,628] ([629,630] )[630,631] {[632,633] name[635,642] ([642,643] {[643,644] name[645,646] :[646,647] num[648,649] }[650,651] ,[651,652] num[653,654] )[654,655] ;[655,656] }[657,658] )[658,659] ;[659,660] name[661,668] ([668,669] function[669,677] ([678,679] )[679,680] {[681,682] name[684,691] ([691,692] {[692,693] name[694,695] :[695,696] num[697,698] }[699,700] ,[700,701] num[702,703] )[703,704] ;[704,705] }[706,707] )[707,708] ;[708,709] name[710,717] .[717,718] name[718,721] ([721,722] name[722,725] .[725,726] name[726,730] ([730,731] )[731,732] )[732,733] ;[733,734] end=735
```

## parses: tree

```
Program[0,735] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,133]
    id: Identifier[23,28] name="check"
    params[0]: Identifier[29,30] name="a"
    params[1]: Identifier[32,33] name="b"
    params[2]: Identifier[35,36] name="c"
    params[3]: Identifier[38,39] name="d"
    params[4]: Identifier[41,42] name="e"
    params[5]: Identifier[44,45] name="f"
    body: BlockStatement[47,133]
      body[0]: IfStatement[50,111]
        test: UnaryExpression[54,85] prefix operator="!"
          argument: LogicalExpression[56,84] operator="&&"
            left: LogicalExpression[57,73] operator="||"
              left: BinaryExpression[57,63] operator="=="
                left: Identifier[57,58] name="a"
                right: Identifier[62,63] name="b"
              right: BinaryExpression[67,73] operator="=="
                left: Identifier[67,68] name="c"
                right: Identifier[72,73] name="d"
            right: BinaryExpression[78,84] operator="=="
              left: Identifier[78,79] name="e"
              right: Identifier[83,84] name="f"
        consequent: ThrowStatement[87,111]
          argument: NewExpression[93,110]
            callee: Identifier[97,102] name="Error"
            arguments: Literal[103,109] value="none" raw="\"none\""
      body[1]: ExpressionStatement[113,131]
        expression: CallExpression[113,130]
          callee: MemberExpression[113,121]
            object: Identifier[113,116] name="log"
            property: Identifier[117,121] name="push"
          arguments: Literal[122,129] value="equal" raw="\"equal\""
  body[2]: FunctionDeclaration[134,234]
    id: Identifier[143,148] name="typed"
    params[0]: Identifier[149,150] name="a"
    params[1]: Identifier[152,153] name="b"
    body: BlockStatement[155,234]
      body[0]: IfStatement[158,212]
        test: UnaryExpression[162,185] prefix operator="!"
          argument: LogicalExpression[164,184] operator="&&"
            left: BinaryExpression[164,178] operator="<"
              left: UnaryExpression[164,172] prefix operator="typeof"
                argument: Identifier[171,172] name="a"
              right: Literal[175,178] value="u" raw="\"u\""
            right: UnaryExpression[182,184] prefix operator="!"
              argument: Identifier[183,184] name="b"
        consequent: ThrowStatement[187,212]
          argument: NewExpression[193,211]
            callee: Identifier[197,202] name="Error"
            arguments: Literal[203,210] value="typed" raw="\"typed\""
      body[1]: ExpressionStatement[214,232]
        expression: CallExpression[214,231]
          callee: MemberExpression[214,222]
            object: Identifier[214,217] name="log"
            property: Identifier[218,222] name="push"
          arguments: Literal[223,230] value="typed" raw="\"typed\""
  body[3]: FunctionDeclaration[235,330]
    id: Identifier[244,251] name="chained"
    params[0]: Identifier[252,253] name="a"
    params[1]: Identifier[255,256] name="b"
    body: BlockStatement[258,330]
      body[0]: IfStatement[261,306]
        test: UnaryExpression[265,277] prefix operator="!"
          argument: LogicalExpression[267,276] operator="&&"
            left: MemberExpression[267,270]
              object: Identifier[267,268] name="a"
              property: Identifier[269,270] name="x"
            right: UnaryExpression[274,276] prefix operator="!"
              argument: Identifier[275,276] name="b"
        consequent: ThrowStatement[279,306]
          argument: NewExpression[285,305]
            callee: Identifier[289,294] name="Error"
            arguments: Literal[295,304] value="chained" raw="\"chained\""
      body[1]: ExpressionStatement[308,328]
        expression: CallExpression[308,327]
          callee: MemberExpression[308,316]
            object: Identifier[308,311] name="log"
            property: Identifier[312,316] name="push"
          arguments: Literal[317,326] value="chained" raw="\"chained\""
  body[4]: FunctionDeclaration[331,419]
    id: Identifier[340,347] name="attempt"
    params: Identifier[348,350] name="fn"
    body: BlockStatement[352,419]
      body: TryStatement[355,417]
        block: BlockStatement[359,371]
          body: ExpressionStatement[363,368]
            expression: CallExpression[363,367]
              callee: Identifier[363,365] name="fn"
        handler: CatchClause[372,417]
          param: Identifier[379,384] name="error"
          body: BlockStatement[386,417]
            body: ExpressionStatement[390,414]
              expression: CallExpression[390,413]
                callee: MemberExpression[390,398]
                  object: Identifier[390,393] name="log"
                  property: Identifier[394,398] name="push"
                arguments: MemberExpression[399,412]
                  object: Identifier[399,404] name="error"
                  property: Identifier[405,412] name="message"
  body[5]: ExpressionStatement[420,471]
    expression: CallExpression[420,470]
      callee: Identifier[420,427] name="attempt"
      arguments: FunctionExpression[428,469]
        body: BlockStatement[440,469]
          body: ExpressionStatement[443,467]
            expression: CallExpression[443,466]
              callee: Identifier[443,448] name="check"
              arguments[0]: Literal[449,450] value=1 raw="1"
              arguments[1]: Literal[452,453] value=1 raw="1"
              arguments[2]: Literal[455,456] value=0 raw="0"
              arguments[3]: Literal[458,459] value=1 raw="1"
              arguments[4]: Literal[461,462] value=2 raw="2"
              arguments[5]: Literal[464,465] value=2 raw="2"
  body[6]: ExpressionStatement[472,523]
    expression: CallExpression[472,522]
      callee: Identifier[472,479] name="attempt"
      arguments: FunctionExpression[480,521]
        body: BlockStatement[492,521]
          body: ExpressionStatement[495,519]
            expression: CallExpression[495,518]
              callee: Identifier[495,500] name="check"
              arguments[0]: Literal[501,502] value=1 raw="1"
              arguments[1]: Literal[504,505] value=0 raw="0"
              arguments[2]: Literal[507,508] value=0 raw="0"
              arguments[3]: Literal[510,511] value=1 raw="1"
              arguments[4]: Literal[513,514] value=2 raw="2"
              arguments[5]: Literal[516,517] value=2 raw="2"
  body[7]: ExpressionStatement[524,563]
    expression: CallExpression[524,562]
      callee: Identifier[524,531] name="attempt"
      arguments: FunctionExpression[532,561]
        body: BlockStatement[544,561]
          body: ExpressionStatement[547,559]
            expression: CallExpression[547,558]
              callee: Identifier[547,552] name="typed"
              arguments[0]: Literal[553,554] value=1 raw="1"
              arguments[1]: Literal[556,557] value=0 raw="0"
  body[8]: ExpressionStatement[564,611]
    expression: CallExpression[564,610]
      callee: Identifier[564,571] name="attempt"
      arguments: FunctionExpression[572,609]
        body: BlockStatement[584,609]
          body: ExpressionStatement[587,607]
            expression: CallExpression[587,606]
              callee: Identifier[587,592] name="typed"
              arguments[0]: Identifier[593,602] name="undefined"
              arguments[1]: Literal[604,605] value=0 raw="0"
  body[9]: ExpressionStatement[612,660]
    expression: CallExpression[612,659]
      callee: Identifier[612,619] name="attempt"
      arguments: FunctionExpression[620,658]
        body: BlockStatement[632,658]
          body: ExpressionStatement[635,656]
            expression: CallExpression[635,655]
              callee: Identifier[635,642] name="chained"
              arguments[0]: ObjectExpression[643,651]
                properties: Property[645,649] kind="init"
                  key: Identifier[645,646] name="x"
                  value: Literal[648,649] value=1 raw="1"
              arguments[1]: Literal[653,654] value=0 raw="0"
  body[10]: ExpressionStatement[661,709]
    expression: CallExpression[661,708]
      callee: Identifier[661,668] name="attempt"
      arguments: FunctionExpression[669,707]
        body: BlockStatement[681,707]
          body: ExpressionStatement[684,705]
            expression: CallExpression[684,704]
              callee: Identifier[684,691] name="chained"
              arguments[0]: ObjectExpression[692,700]
                properties: Property[694,698] kind="init"
                  key: Identifier[694,695] name="x"
                  value: Literal[697,698] value=1 raw="1"
              arguments[1]: Literal[702,703] value=1 raw="1"
  body[11]: ExpressionStatement[710,734]
    expression: CallExpression[710,733]
      callee: MemberExpression[710,721]
        object: Identifier[710,717] name="console"
        property: Identifier[718,721] name="log"
      arguments: CallExpression[722,732]
        callee: MemberExpression[722,730]
          object: Identifier[722,725] name="log"
          property: Identifier[726,730] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function check(a, b, c, d, e, f) {
  if (!((a == b || c == d) && e == f)) throw new Error("none");
  log.push("equal");
}
function typed(a, b) {
  if (!(typeof a < "u" && !b)) throw new Error("typed");
  log.push("typed");
}
function chained(a, b) {
  if (!(a.x && !b)) throw new Error("chained");
  log.push("chained");
}
function attempt(fn) {
  try {
    fn();
  } catch (error) {
    log.push(error.message);
  }
}
attempt(
  function() {
    check(1, 1, 0, 1, 2, 2);
  }
);
attempt(
  function() {
    check(1, 0, 0, 1, 2, 2);
  }
);
attempt(
  function() {
    typed(1, 0);
  }
);
attempt(
  function() {
    typed(undefined, 0);
  }
);
attempt(
  function() {
    chained({ x: 1 }, 0);
  }
);
attempt(
  function() {
    chained({ x: 1 }, 1);
  }
);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function check(a,b,c,d,e,f){if(!((a==b||c==d)&&e==f))throw new Error("none");log.push("equal")}function typed(a,b){if(!(typeof a<"u"&&!b))throw new Error("typed");log.push("typed")}function chained(a,b){if(!(a.x&&!b))throw new Error("chained");log.push("chained")}function attempt(fn){try{fn()}catch(error){log.push(error.message)}}attempt(function(){check(1,1,0,1,2,2)});attempt(function(){check(1,0,0,1,2,2)});attempt(function(){typed(1,0)});attempt(function(){typed(undefined,0)});attempt(function(){chained({x:1},0)});attempt(function(){chained({x:1},1)});console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function check(a,b,c,d,e,f){if(!((a==b||c==d)&&e==f))throw Error("none");log.push("equal")}function typed(a,b){if(a===void 0||b)throw Error("typed");log.push("typed")}function chained(a,b){if(!a.x||b)throw Error("chained");log.push("chained")}function attempt(fn){try{fn()}catch(error){log.push(error.message)}}attempt(function(){check(1,1,0,1,2,2)}),attempt(function(){check(1,0,0,1,2,2)}),attempt(function(){typed(1,0)}),attempt(function(){typed(void 0,0)}),attempt(function(){chained({x:1},0)}),attempt(function(){chained({x:1},1)}),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function check(a,b,c,d,e,f){if(!((a==b||c==d)&&e==f))throw Error(`none`);log.push(`equal`)}function typed(a,b){if(a===void 0||b)throw Error(`typed`);log.push(`typed`)}function chained(a,b){if(!a.x||b)throw Error(`chained`);log.push(`chained`)}function attempt(fn){try{fn()}catch(error){log.push(error.message)}}attempt(function(){check(1,1,0,1,2,2)}),attempt(function(){check(1,0,0,1,2,2)}),attempt(function(){typed(1,0)}),attempt(function(){typed(void 0,0)}),attempt(function(){chained({x:1},0)}),attempt(function(){chained({x:1},1)}),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function check(a, b, c, d, e, f) {
	if (!((a == b || c == d) && e == f)) throw new Error("none");
	log.push("equal");
}
function typed(a, b) {
	if (!(typeof a < "u" && !b)) throw new Error("typed");
	log.push("typed");
}
function chained(a, b) {
	if (!(a.x && !b)) throw new Error("chained");
	log.push("chained");
}
function attempt(fn) {
	try {
		fn();
	} catch (error) {
		log.push(error.message);
	}
}
attempt(function () {
	check(1, 1, 0, 1, 2, 2);
});
attempt(function () {
	check(1, 0, 0, 1, 2, 2);
});
attempt(function () {
	typed(1, 0);
});
attempt(function () {
	typed(undefined, 0);
});
attempt(function () {
	chained({ x: 1 }, 0);
});
attempt(function () {
	chained({ x: 1 }, 1);
});
console.log(log.join());

```
