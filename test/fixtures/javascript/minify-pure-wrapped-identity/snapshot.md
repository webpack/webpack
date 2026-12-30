## tokenizes: tokens

```
comment[0,78|2,78|0,2]// comment[79,159|81,159|79,81]// function[160,168] name[169,173] ([173,174] name[174,179] )[179,180] {[181,182] return[184,190] name[191,196] ;[196,197] }[198,199] function[200,208] name[209,219] ([219,220] ...[220,223] name[223,229] )[229,230] {[231,232] return[234,240] name[241,247] [[247,248] num[248,249] ][249,250] ;[250,251] }[252,253] function[254,262] name[263,268] ([268,269] name[269,274] )[274,275] {[276,277] return[279,285] ([286,287] )[287,288] =>[289,291] name[292,295] ([295,296] string[296,302|297,301]="made" ,[302,303] name[304,309] )[309,310] ;[310,311] }[312,313] name[314,319] function[320,328] name[329,339] ([339,340] name[340,345] )[345,346] {[347,348] }[348,349] function[350,358] name[359,364] ([364,365] name[365,370] )[370,371] {[372,373] }[373,374] const[375,380] name[381,388] =[389,390] ([391,392] name[392,395] )[395,396] =>[397,399] {[400,401] try[403,406] {[407,408] name[411,414] ([414,415] )[415,416] ;[416,417] }[419,420] catch[421,426] ([427,428] name[428,433] )[433,434] {[435,436] name[439,442] ([442,443] name[443,448] .[448,449] name[449,453] )[453,454] ;[454,455] }[457,458] }[459,460] ;[460,461] name[462,469] ([469,470] ([470,471] )[471,472] =>[473,475] ([476,477] comment[477,492|479,490|477,479]/* name[493,503] ([503,504] name[504,509] )[509,510] )[510,511] ([511,512] )[512,513] )[513,514] ;[514,515] name[516,523] ([523,524] ([524,525] )[525,526] =>[527,529] ([530,531] comment[531,546|533,544|531,533]/* name[547,551] ([551,552] name[552,557] ([557,558] name[558,561] )[561,562] )[562,563] )[563,564] ([564,565] )[565,566] )[566,567] ;[567,568] name[569,576] ([576,577] ([577,578] )[578,579] =>[580,582] ([583,584] comment[584,599|586,597|584,586]/* name[600,604] ([604,605] name[605,608] )[608,609] )[609,610] ([610,611] )[611,612] )[612,613] ;[613,614] name[615,622] ([622,623] ([623,624] )[624,625] =>[626,628] ([629,630] comment[630,645|632,643|630,632]/* name[646,650] ([650,651] name[651,661] ([661,662] name[662,665] )[665,666] )[666,667] )[667,668] ([668,669] )[669,670] )[670,671] ;[671,672] name[673,680] ([680,681] ([681,682] )[682,683] =>[684,686] ([687,688] comment[688,703|690,701|688,690]/* name[704,708] ([708,709] name[709,712] ([712,713] name[713,718] ,[718,719] num[720,721] )[721,722] )[722,723] )[723,724] ([724,725] )[725,726] )[726,727] ;[727,728] name[729,736] ([736,737] ([737,738] )[738,739] =>[740,742] ([743,744] comment[744,759|746,757|744,746]/* name[760,764] ([764,765] comment[765,780|767,778|765,767]/* name[781,785] ([785,786] function[786,794] ([795,796] )[796,797] {[798,799] }[799,800] )[800,801] ([801,802] )[802,803] )[803,804] ([804,805] name[805,808] )[808,809] )[809,810] ([810,811] )[811,812] )[812,813] ;[813,814] name[815,822] ([822,823] ([823,824] )[824,825] =>[826,828] ([829,830] comment[830,845|832,843|830,832]/* name[846,850] ([850,851] function[851,859] ([860,861] )[861,862] {[863,864] }[864,865] )[865,866] )[866,867] ([867,868] )[868,869] )[869,870] ;[870,871] name[872,879] ([879,880] ([880,881] )[881,882] =>[883,885] name[886,889] ([889,890] ([890,891] name[891,896] ([896,897] name[897,900] )[900,901] )[901,902] ([902,903] name[903,906] )[906,907] )[907,908] )[908,909] ;[909,910] ([911,912] comment[912,927|914,925|912,914]/* name[928,932] ([932,933] function[933,941] ([942,943] )[943,944] {[945,946] }[946,947] )[947,948] )[948,949] ([949,950] )[950,951] ;[951,952] end=953
```

## parses: tree

```
Program[0,953] sourceType="module"
  body[0]: FunctionDeclaration[160,199]
    id: Identifier[169,173] name="same"
    params: Identifier[174,179] name="value"
    body: BlockStatement[181,199]
      body: ReturnStatement[184,197]
        argument: Identifier[191,196] name="value"
  body[1]: FunctionDeclaration[200,253]
    id: Identifier[209,219] name="sameOfRest"
    params: RestElement[220,229]
      argument: Identifier[223,229] name="values"
    body: BlockStatement[231,253]
      body: ReturnStatement[234,251]
        argument: MemberExpression[241,250] computed
          object: Identifier[241,247] name="values"
          property: Literal[248,249] value=0 raw="0"
  body[2]: FunctionDeclaration[254,313]
    id: Identifier[263,268] name="makes"
    params: Identifier[269,274] name="value"
    body: BlockStatement[276,313]
      body: ReturnStatement[279,311]
        argument: ArrowFunctionExpression[286,310] expression
          body: CallExpression[292,310]
            callee: Identifier[292,295] name="say"
            arguments[0]: Literal[296,302] value="made" raw="\"made\""
            arguments[1]: Identifier[304,309] name="value"
  body[3]: FunctionDeclaration[314,349] async
    id: Identifier[329,339] name="makesLater"
    params: Identifier[340,345] name="value"
    body: BlockStatement[347,349]
  body[4]: FunctionDeclaration[350,374]
    id: Identifier[359,364] name="drops"
    params: Identifier[365,370] name="value"
    body: BlockStatement[372,374]
  body[5]: VariableDeclaration[375,461] kind="const"
    declarations: VariableDeclarator[381,460]
      id: Identifier[381,388] name="attempt"
      init: ArrowFunctionExpression[391,460]
        params: Identifier[392,395] name="run"
        body: BlockStatement[400,460]
          body: TryStatement[403,458]
            block: BlockStatement[407,420]
              body: ExpressionStatement[411,417]
                expression: CallExpression[411,416]
                  callee: Identifier[411,414] name="run"
            handler: CatchClause[421,458]
              param: Identifier[428,433] name="error"
              body: BlockStatement[435,458]
                body: ExpressionStatement[439,455]
                  expression: CallExpression[439,454]
                    callee: Identifier[439,442] name="say"
                    arguments: MemberExpression[443,453]
                      object: Identifier[443,448] name="error"
                      property: Identifier[449,453] name="name"
  body[6]: ExpressionStatement[462,515]
    expression: CallExpression[462,514]
      callee: Identifier[462,469] name="attempt"
      arguments: ArrowFunctionExpression[470,513] expression
        body: CallExpression[476,513]
          callee: CallExpression[493,510]
            callee: Identifier[493,503] name="sameOfRest"
            arguments: Identifier[504,509] name="given"
  body[7]: ExpressionStatement[516,568]
    expression: CallExpression[516,567]
      callee: Identifier[516,523] name="attempt"
      arguments: ArrowFunctionExpression[524,566] expression
        body: CallExpression[530,566]
          callee: CallExpression[547,563]
            callee: Identifier[547,551] name="same"
            arguments: CallExpression[552,562]
              callee: Identifier[552,557] name="makes"
              arguments: Identifier[558,561] name="say"
  body[8]: ExpressionStatement[569,614]
    expression: CallExpression[569,613]
      callee: Identifier[569,576] name="attempt"
      arguments: ArrowFunctionExpression[577,612] expression
        body: CallExpression[583,612]
          callee: CallExpression[600,609]
            callee: Identifier[600,604] name="same"
            arguments: Identifier[605,608] name="say"
  body[9]: ExpressionStatement[615,672]
    expression: CallExpression[615,671]
      callee: Identifier[615,622] name="attempt"
      arguments: ArrowFunctionExpression[623,670] expression
        body: CallExpression[629,670]
          callee: CallExpression[646,667]
            callee: Identifier[646,650] name="same"
            arguments: CallExpression[651,666]
              callee: Identifier[651,661] name="makesLater"
              arguments: Identifier[662,665] name="say"
  body[10]: ExpressionStatement[673,728]
    expression: CallExpression[673,727]
      callee: Identifier[673,680] name="attempt"
      arguments: ArrowFunctionExpression[681,726] expression
        body: CallExpression[687,726]
          callee: CallExpression[704,723]
            callee: Identifier[704,708] name="same"
            arguments: CallExpression[709,722]
              callee: Identifier[709,712] name="say"
              arguments[0]: Identifier[713,718] name="given"
              arguments[1]: Literal[720,721] value=2 raw="2"
  body[11]: ExpressionStatement[729,814]
    expression: CallExpression[729,813]
      callee: Identifier[729,736] name="attempt"
      arguments: ArrowFunctionExpression[737,812] expression
        body: CallExpression[743,812]
          callee: CallExpression[760,809]
            callee: CallExpression[760,804]
              callee: Identifier[760,764] name="same"
              arguments: CallExpression[781,803]
                callee: CallExpression[781,801]
                  callee: Identifier[781,785] name="same"
                  arguments: FunctionExpression[786,800]
                    body: BlockStatement[798,800]
            arguments: Identifier[805,808] name="say"
  body[12]: ExpressionStatement[815,871]
    expression: CallExpression[815,870]
      callee: Identifier[815,822] name="attempt"
      arguments: ArrowFunctionExpression[823,869] expression
        body: CallExpression[829,869]
          callee: CallExpression[846,866]
            callee: Identifier[846,850] name="same"
            arguments: FunctionExpression[851,865]
              body: BlockStatement[863,865]
  body[13]: ExpressionStatement[872,910]
    expression: CallExpression[872,909]
      callee: Identifier[872,879] name="attempt"
      arguments: ArrowFunctionExpression[880,908] expression
        body: CallExpression[886,908]
          callee: Identifier[886,889] name="say"
          arguments: CallExpression[890,907]
            callee: CallExpression[891,901]
              callee: Identifier[891,896] name="drops"
              arguments: Identifier[897,900] name="say"
            arguments: Identifier[903,906] name="say"
  body[14]: ExpressionStatement[911,952]
    expression: CallExpression[911,951]
      callee: CallExpression[928,948]
        callee: Identifier[928,932] name="same"
        arguments: FunctionExpression[933,947]
          body: BlockStatement[945,947]
```

## prints {"mode":"beautify"}: code

```
function same(value) {
  return value;
}
function sameOfRest(...values) {
  return values[0];
}
function makes(value) {
  return () => say("made", value);
}
async function makesLater(value) {}
function drops(value) {}
const attempt = (run) => {
  try {
    run();
  } catch (error) {
    say(error.name);
  }
};
attempt(() => sameOfRest(given)());
attempt(() => same(makes(say))());
attempt(() => same(say)());
attempt(() => same(makesLater(say))());
attempt(() => same(say(given, 2))());
attempt(() => same(same(function () {})())(say)());
attempt(() => same(function () {})());
attempt(() => say(drops(say)(say)));
same(function () {})();
```

## prints {"mode":"minify"}: code

```
function same(value){return value}function sameOfRest(...values){return values[0]}function makes(value){return()=>say("made",value)}async function makesLater(value){}function drops(value){}const attempt=run=>{try{run()}catch(error){say(error.name)}};attempt(()=>sameOfRest(given)());attempt(()=>same(makes(say))());attempt(()=>same(say)());attempt(()=>same(makesLater(say))());attempt(()=>same(say(given,2))());attempt(()=>same(same(function(){})())(say)());attempt(()=>same(function(){})());attempt(()=>say(drops(say)(say)));same(function(){})();
```

## prints {"mode":"minify","sourceType":"script","compress":{"unsafe":true,"passes":3,"pure_getters":true,"unsafe_arrows":true,"unsafe_methods":true},"ecma":2020,"mangle":{"toplevel":true},"toplevel":true}: code

```
function n(n){return n}let a=n=>{try{n()}catch(n){say(n.name)}};a(()=>function(...n){return n[0]}(given)()),a(()=>n(function(n){return()=>say(`made`,n)}(say))()),a(()=>n(say)()),a(()=>n(async function(){}(say))()),a(()=>n(say(given,2))()),a(()=>n(n(()=>{})())(say)()),a(()=>n(()=>{})()),a(()=>say((void say)(say))),n(()=>{})();
```

## prints {"mode":"minify","sourceType":"script","compress":{"passes":2},"mangle":{"toplevel":true},"toplevel":true,"format":{"comments":"all"}}: code

```
// A function a pure call hands back is called where it stands, but where what
// it hands back is no plain function, takes a rest or is passed something else.
function a(a){return a}let e=a=>{try{a()}catch(a){say(a.name)}};e(()=>function(...a){return a[0]}(given)()),e(()=>a(function(a){return()=>say("made",a)}(say))()),e(()=>a(say)()),e(()=>a(async function(){}(say))()),e(()=>a(say(given,2))()),e(()=>a(a(function(){})())(say)()),e(()=>a(function(){})()),e(()=>say((void say)(say))),a(function(){})();
```

## prints {"mode":"copy"}: code

```
// A function a pure call hands back is called where it stands, but where what
// it hands back is no plain function, takes a rest or is passed something else.
function same(value) {
	return value;
}
function sameOfRest(...values) {
	return values[0];
}
function makes(value) {
	return () => say("made", value);
}
async function makesLater(value) {}
function drops(value) {}
const attempt = (run) => {
	try {
		run();
	} catch (error) {
		say(error.name);
	}
};
attempt(() => (/* @__PURE__ */ sameOfRest(given))());
attempt(() => (/* @__PURE__ */ same(makes(say)))());
attempt(() => (/* @__PURE__ */ same(say))());
attempt(() => (/* @__PURE__ */ same(makesLater(say)))());
attempt(() => (/* @__PURE__ */ same(say(given, 2)))());
attempt(() => (/* @__PURE__ */ same(/* @__PURE__ */ same(function () {})())(say))());
attempt(() => (/* @__PURE__ */ same(function () {}))());
attempt(() => say((drops(say))(say)));
(/* @__PURE__ */ same(function () {}))();

```
