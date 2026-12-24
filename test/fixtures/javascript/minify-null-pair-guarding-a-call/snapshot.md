## tokenizes: tokens

```
comment[0,71|2,71|0,2]// var[72,75] name[76,79] =[80,81] [[82,83] ][83,84] ;[84,85] function[86,94] name[95,99] ([99,100] name[100,105] )[105,106] {[107,108] name[110,113] .[113,114] name[114,118] ([118,119] string[119,125|120,124]="make" )[125,126] ;[126,127] return[129,135] name[136,141] ?[142,143] string[144,150|145,149]="made" :[151,152] name[153,158] ==/!=/===/!==[159,162] num[163,164] ?[165,166] num[167,168] :[169,170] name[171,176] ;[176,177] }[178,179] function[180,188] name[189,192] ([192,193] name[193,198] )[198,199] {[200,201] name[203,206] .[206,207] name[207,211] ([211,212] string[212,217|213,216]="hit" +/-[218,219] name[220,226] ([226,227] name[227,232] )[232,233] )[233,234] ;[234,235] return[237,243] true[244,248] ;[248,249] }[250,251] function[252,260] name[261,267] ([267,268] name[268,273] )[273,274] {[275,276] ([278,279] name[279,284] ==/!=/===/!==[285,288] null[289,293] ||[294,296] name[297,302] ==/!=/===/!==[303,306] name[307,316] )[316,317] &&[318,320] name[321,324] ([324,325] name[325,330] )[330,331] ;[331,332] }[333,334] function[335,343] name[344,349] ([349,350] name[350,355] )[355,356] {[357,358] ([360,361] name[361,366] ==/!=/===/!==[367,370] name[371,380] ||[381,383] name[384,389] ==/!=/===/!==[390,393] null[394,398] )[398,399] &&[400,402] name[403,406] ([406,407] name[407,412] )[412,413] ;[413,414] }[415,416] function[417,425] name[426,431] ([431,432] name[432,437] )[437,438] {[439,440] ([442,443] name[443,448] ==/!=/===/!==[449,452] null[453,457] ||[458,460] typeof[461,467] name[468,473] ==/!=/===/!==[474,477] string[478,489|479,488]="undefined" )[489,490] &&[491,493] name[494,497] ([497,498] name[498,503] )[503,504] ;[504,505] }[506,507] function[508,516] name[517,522] ([522,523] name[523,528] )[528,529] {[530,531] ([533,534] name[534,539] ==/!=/===/!==[540,543] null[544,548] &&[549,551] name[552,557] ==/!=/===/!==[558,561] name[562,571] )[571,572] ||[573,575] name[576,579] ([579,580] name[580,585] )[585,586] ;[586,587] }[588,589] function[590,598] name[599,606] ([606,607] name[607,612] )[612,613] {[614,615] name[617,622] =[623,624] name[625,629] ([629,630] name[630,635] )[635,636] ;[636,637] !/~[639,640] name[640,645] ||[646,648] name[649,654] ==/!=/===/!==[655,658] name[659,668] ||[669,671] name[672,677] ==/!=/===/!==[678,681] null[682,686] ||[687,689] name[690,693] ([693,694] name[694,699] )[699,700] ;[700,701] }[702,703] [[704,705] null[705,709] ,[709,710] name[711,720] ,[720,721] num[722,723] ,[723,724] num[725,726] ,[726,727] string[728,730|729,729]="" ,[730,731] string[732,738|733,737]="text" ,[738,739] {[740,741] name[742,743] :[743,744] num[745,746] }[747,748] ,[748,749] true[750,754] ][754,755] .[755,756] name[756,763] ([763,764] function[764,772] ([773,774] name[774,779] )[779,780] {[781,782] name[784,787] .[787,788] name[788,792] ([792,793] name[793,799] ([799,800] name[800,806] ([806,807] name[807,812] )[812,813] )[813,814] )[814,815] ;[815,816] name[818,821] .[821,822] name[822,826] ([826,827] name[827,833] ([833,834] name[834,839] ([839,840] name[840,845] )[845,846] )[846,847] )[847,848] ;[848,849] name[851,854] .[854,855] name[855,859] ([859,860] name[860,866] ([866,867] name[867,872] ([872,873] name[873,878] )[878,879] )[879,880] )[880,881] ;[881,882] name[884,887] .[887,888] name[888,892] ([892,893] name[893,899] ([899,900] name[900,905] ([905,906] name[906,911] )[911,912] )[912,913] )[913,914] ;[914,915] name[917,920] .[920,921] name[921,925] ([925,926] name[926,932] ([932,933] name[933,940] ([940,941] name[941,946] )[946,947] )[947,948] )[948,949] ;[949,950] }[951,952] )[952,953] ;[953,954] name[955,962] .[962,963] name[963,966] ([966,967] name[967,970] .[970,971] name[971,975] ([975,976] )[976,977] )[977,978] ;[978,979] end=980
```

## parses: tree

```
Program[0,980] sourceType="module"
  body[0]: VariableDeclaration[72,85] kind="var"
    declarations: VariableDeclarator[76,84]
      id: Identifier[76,79] name="log"
      init: ArrayExpression[82,84]
  body[1]: FunctionDeclaration[86,179]
    id: Identifier[95,99] name="make"
    params: Identifier[100,105] name="value"
    body: BlockStatement[107,179]
      body[0]: ExpressionStatement[110,127]
        expression: CallExpression[110,126]
          callee: MemberExpression[110,118]
            object: Identifier[110,113] name="log"
            property: Identifier[114,118] name="push"
          arguments: Literal[119,125] value="make" raw="\"make\""
      body[1]: ReturnStatement[129,177]
        argument: ConditionalExpression[136,176]
          test: Identifier[136,141] name="value"
          consequent: Literal[144,150] value="made" raw="\"made\""
          alternate: ConditionalExpression[153,176]
            test: BinaryExpression[153,164] operator="==="
              left: Identifier[153,158] name="value"
              right: Literal[163,164] value=0 raw="0"
            consequent: Literal[167,168] value=1 raw="1"
            alternate: Identifier[171,176] name="value"
  body[2]: FunctionDeclaration[180,251]
    id: Identifier[189,192] name="hit"
    params: Identifier[193,198] name="value"
    body: BlockStatement[200,251]
      body[0]: ExpressionStatement[203,235]
        expression: CallExpression[203,234]
          callee: MemberExpression[203,211]
            object: Identifier[203,206] name="log"
            property: Identifier[207,211] name="push"
          arguments: BinaryExpression[212,233] operator="+"
            left: Literal[212,217] value="hit" raw="\"hit\""
            right: CallExpression[220,233]
              callee: Identifier[220,226] name="String"
              arguments: Identifier[227,232] name="value"
      body[1]: ReturnStatement[237,249]
        argument: Literal[244,248] value=true raw="true"
  body[3]: FunctionDeclaration[252,334]
    id: Identifier[261,267] name="guards"
    params: Identifier[268,273] name="value"
    body: BlockStatement[275,334]
      body: ExpressionStatement[278,332]
        expression: LogicalExpression[278,331] operator="&&"
          left: LogicalExpression[279,316] operator="||"
            left: BinaryExpression[279,293] operator="==="
              left: Identifier[279,284] name="value"
              right: Literal[289,293] raw="null"
            right: BinaryExpression[297,316] operator="==="
              left: Identifier[297,302] name="value"
              right: Identifier[307,316] name="undefined"
          right: CallExpression[321,331]
            callee: Identifier[321,324] name="hit"
            arguments: Identifier[325,330] name="value"
  body[4]: FunctionDeclaration[335,416]
    id: Identifier[344,349] name="first"
    params: Identifier[350,355] name="value"
    body: BlockStatement[357,416]
      body: ExpressionStatement[360,414]
        expression: LogicalExpression[360,413] operator="&&"
          left: LogicalExpression[361,398] operator="||"
            left: BinaryExpression[361,380] operator="==="
              left: Identifier[361,366] name="value"
              right: Identifier[371,380] name="undefined"
            right: BinaryExpression[384,398] operator="==="
              left: Identifier[384,389] name="value"
              right: Literal[394,398] raw="null"
          right: CallExpression[403,413]
            callee: Identifier[403,406] name="hit"
            arguments: Identifier[407,412] name="value"
  body[5]: FunctionDeclaration[417,507]
    id: Identifier[426,431] name="types"
    params: Identifier[432,437] name="value"
    body: BlockStatement[439,507]
      body: ExpressionStatement[442,505]
        expression: LogicalExpression[442,504] operator="&&"
          left: LogicalExpression[443,489] operator="||"
            left: BinaryExpression[443,457] operator="==="
              left: Identifier[443,448] name="value"
              right: Literal[453,457] raw="null"
            right: BinaryExpression[461,489] operator="==="
              left: UnaryExpression[461,473] prefix operator="typeof"
                argument: Identifier[468,473] name="value"
              right: Literal[478,489] value="undefined" raw="\"undefined\""
          right: CallExpression[494,504]
            callee: Identifier[494,497] name="hit"
            arguments: Identifier[498,503] name="value"
  body[6]: FunctionDeclaration[508,589]
    id: Identifier[517,522] name="skips"
    params: Identifier[523,528] name="value"
    body: BlockStatement[530,589]
      body: ExpressionStatement[533,587]
        expression: LogicalExpression[533,586] operator="||"
          left: LogicalExpression[534,571] operator="&&"
            left: BinaryExpression[534,548] operator="!=="
              left: Identifier[534,539] name="value"
              right: Literal[544,548] raw="null"
            right: BinaryExpression[552,571] operator="!=="
              left: Identifier[552,557] name="value"
              right: Identifier[562,571] name="undefined"
          right: CallExpression[576,586]
            callee: Identifier[576,579] name="hit"
            arguments: Identifier[580,585] name="value"
  body[7]: FunctionDeclaration[590,703]
    id: Identifier[599,606] name="chained"
    params: Identifier[607,612] name="value"
    body: BlockStatement[614,703]
      body[0]: ExpressionStatement[617,637]
        expression: AssignmentExpression[617,636] operator="="
          left: Identifier[617,622] name="value"
          right: CallExpression[625,636]
            callee: Identifier[625,629] name="make"
            arguments: Identifier[630,635] name="value"
      body[1]: ExpressionStatement[639,701]
        expression: LogicalExpression[639,700] operator="||"
          left: LogicalExpression[639,686] operator="||"
            left: LogicalExpression[639,668] operator="||"
              left: UnaryExpression[639,645] prefix operator="!"
                argument: Identifier[640,645] name="value"
              right: BinaryExpression[649,668] operator="==="
                left: Identifier[649,654] name="value"
                right: Identifier[659,668] name="undefined"
            right: BinaryExpression[672,686] operator="==="
              left: Identifier[672,677] name="value"
              right: Literal[682,686] raw="null"
          right: CallExpression[690,700]
            callee: Identifier[690,693] name="hit"
            arguments: Identifier[694,699] name="value"
  body[8]: ExpressionStatement[704,954]
    expression: CallExpression[704,953]
      callee: MemberExpression[704,763]
        object: ArrayExpression[704,755]
          elements[0]: Literal[705,709] raw="null"
          elements[1]: Identifier[711,720] name="undefined"
          elements[2]: Literal[722,723] value=0 raw="0"
          elements[3]: Literal[725,726] value=1 raw="1"
          elements[4]: Literal[728,730] raw="\"\""
          elements[5]: Literal[732,738] value="text" raw="\"text\""
          elements[6]: ObjectExpression[740,748]
            properties: Property[742,746] kind="init"
              key: Identifier[742,743] name="a"
              value: Literal[745,746] value=1 raw="1"
          elements[7]: Literal[750,754] value=true raw="true"
        property: Identifier[756,763] name="forEach"
      arguments: FunctionExpression[764,952]
        params: Identifier[774,779] name="value"
        body: BlockStatement[781,952]
          body[0]: ExpressionStatement[784,816]
            expression: CallExpression[784,815]
              callee: MemberExpression[784,792]
                object: Identifier[784,787] name="log"
                property: Identifier[788,792] name="push"
              arguments: CallExpression[793,814]
                callee: Identifier[793,799] name="String"
                arguments: CallExpression[800,813]
                  callee: Identifier[800,806] name="guards"
                  arguments: Identifier[807,812] name="value"
          body[1]: ExpressionStatement[818,849]
            expression: CallExpression[818,848]
              callee: MemberExpression[818,826]
                object: Identifier[818,821] name="log"
                property: Identifier[822,826] name="push"
              arguments: CallExpression[827,847]
                callee: Identifier[827,833] name="String"
                arguments: CallExpression[834,846]
                  callee: Identifier[834,839] name="first"
                  arguments: Identifier[840,845] name="value"
          body[2]: ExpressionStatement[851,882]
            expression: CallExpression[851,881]
              callee: MemberExpression[851,859]
                object: Identifier[851,854] name="log"
                property: Identifier[855,859] name="push"
              arguments: CallExpression[860,880]
                callee: Identifier[860,866] name="String"
                arguments: CallExpression[867,879]
                  callee: Identifier[867,872] name="types"
                  arguments: Identifier[873,878] name="value"
          body[3]: ExpressionStatement[884,915]
            expression: CallExpression[884,914]
              callee: MemberExpression[884,892]
                object: Identifier[884,887] name="log"
                property: Identifier[888,892] name="push"
              arguments: CallExpression[893,913]
                callee: Identifier[893,899] name="String"
                arguments: CallExpression[900,912]
                  callee: Identifier[900,905] name="skips"
                  arguments: Identifier[906,911] name="value"
          body[4]: ExpressionStatement[917,950]
            expression: CallExpression[917,949]
              callee: MemberExpression[917,925]
                object: Identifier[917,920] name="log"
                property: Identifier[921,925] name="push"
              arguments: CallExpression[926,948]
                callee: Identifier[926,932] name="String"
                arguments: CallExpression[933,947]
                  callee: Identifier[933,940] name="chained"
                  arguments: Identifier[941,946] name="value"
  body[9]: ExpressionStatement[955,979]
    expression: CallExpression[955,978]
      callee: MemberExpression[955,966]
        object: Identifier[955,962] name="console"
        property: Identifier[963,966] name="log"
      arguments: CallExpression[967,977]
        callee: MemberExpression[967,975]
          object: Identifier[967,970] name="log"
          property: Identifier[971,975] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function make(value) {
  log.push("make");
  return value ? "made" : value === 0 ? 1 : value;
}
function hit(value) {
  log.push("hit" + String(value));
  return true;
}
function guards(value) {
  (value === null || value === undefined) && hit(value);
}
function first(value) {
  (value === undefined || value === null) && hit(value);
}
function types(value) {
  (value === null || typeof value === "undefined") && hit(value);
}
function skips(value) {
  value !== null && value !== undefined || hit(value);
}
function chained(value) {
  value = make(value);
  !value || value === undefined || value === null || hit(value);
}
[null, undefined, 0, 1, "", "text", { a: 1 }, true].forEach(function (value) {
  log.push(String(guards(value)));
  log.push(String(first(value)));
  log.push(String(types(value)));
  log.push(String(skips(value)));
  log.push(String(chained(value)));
});
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function make(value){log.push("make");return value?"made":value===0?1:value}function hit(value){log.push("hit"+String(value));return true}function guards(value){(value===null||value===undefined)&&hit(value)}function first(value){(value===undefined||value===null)&&hit(value)}function types(value){(value===null||typeof value==="undefined")&&hit(value)}function skips(value){value!==null&&value!==undefined||hit(value)}function chained(value){value=make(value);!value||value===undefined||value===null||hit(value)}[null,undefined,0,1,"","text",{a:1},true].forEach(function(value){log.push(String(guards(value)));log.push(String(first(value)));log.push(String(types(value)));log.push(String(skips(value)));log.push(String(chained(value)))});console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var log=[];function make(u){return log.push("make"),u?"made":u===0?1:u}function hit(u){log.push("hit"+String(u));return!0}function guards(u){u==null&&hit(u)}function first(u){u==null&&hit(u)}function types(u){u==null&&hit(u)}function skips(u){u!=null||hit(u)}function chained(u){!(u=make(u))||u==null||hit(u)}[null,void 0,0,1,"","text",{a:1},!0].forEach(function(u){log.push(String(guards(u))),log.push(String(first(u))),log.push(String(types(u))),log.push(String(skips(u))),log.push(String(chained(u)))}),console.log(log.join());
```

## prints {"mode":"minify","sourceType":"module","compress":{"passes":2},"mangle":{}}: code

```
var u=[];function e(e){u.push("hit"+String(e));return!0}[null,void 0,0,1,"","text",{a:1},!0].forEach(function(l){u.push(String(function(u){u==null&&e(u)}(l))),u.push(String(function(u){u==null&&e(u)}(l))),u.push(String(function(u){u==null&&e(u)}(l))),u.push(String(function(u){u!=null||e(u)}(l))),u.push(String(function(l){!(l=(u.push("make"),l?"made":l===0?1:l))||l==null||e(l)}(l)))}),console.log(u.join());
```

## prints {"mode":"copy"}: code

```
// `x===null||x===undefined` left of `&&` prints as the `==null` it is.
var log = [];
function make(value) {
	log.push("make");
	return value ? "made" : value === 0 ? 1 : value;
}
function hit(value) {
	log.push("hit" + String(value));
	return true;
}
function guards(value) {
	(value === null || value === undefined) && hit(value);
}
function first(value) {
	(value === undefined || value === null) && hit(value);
}
function types(value) {
	(value === null || typeof value === "undefined") && hit(value);
}
function skips(value) {
	(value !== null && value !== undefined) || hit(value);
}
function chained(value) {
	value = make(value);
	!value || value === undefined || value === null || hit(value);
}
[null, undefined, 0, 1, "", "text", { a: 1 }, true].forEach(function (value) {
	log.push(String(guards(value)));
	log.push(String(first(value)));
	log.push(String(types(value)));
	log.push(String(skips(value)));
	log.push(String(chained(value)));
});
console.log(log.join());

```
