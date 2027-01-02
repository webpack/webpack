## tokenizes: tokens

```
comment[0,72|2,72|0,2]// var[73,76] name[77,80] =[81,82] [[83,84] ][84,85] ;[85,86] function[87,95] name[96,99] ([99,100] name[100,105] )[105,106] {[107,108] name[110,113] .[113,114] name[114,118] ([118,119] string[119,124|120,123]="hit" +/-[125,126] name[127,133] ([133,134] name[134,139] )[139,140] )[140,141] ;[141,142] return[144,150] true[151,155] ;[155,156] }[157,158] function[159,167] name[168,173] ([173,174] name[174,179] )[179,180] {[181,182] name[184,187] .[187,188] name[188,192] ([192,193] string[193,200|194,199]="other" +/-[201,202] name[203,209] ([209,210] name[210,215] )[215,216] )[216,217] ;[217,218] return[220,226] false[227,232] ;[232,233] }[234,235] function[236,244] name[245,252] ([252,253] name[253,258] )[258,259] {[260,261] if[263,265] ([266,267] !/~[267,268] ([268,269] typeof[269,275] name[276,281] ==/!=/===/!==[282,285] string[286,297|287,296]="undefined" )[297,298] )[298,299] return[300,306] ;[306,307] name[309,312] ([312,313] name[313,318] )[318,319] ;[319,320] name[322,327] ([327,328] name[328,333] )[333,334] ;[334,335] }[336,337] function[338,346] name[347,354] ([354,355] name[355,360] )[360,361] {[362,363] if[365,367] ([368,369] !/~[369,370] ([370,371] typeof[371,377] name[378,383] ==/!=/===/!==[384,387] string[388,399|389,398]="undefined" )[399,400] )[400,401] return[402,408] ;[408,409] name[411,414] ([414,415] name[415,420] )[420,421] ;[421,422] name[424,429] ([429,430] name[430,435] )[435,436] ;[436,437] }[438,439] function[440,448] name[449,456] ([456,457] name[457,462] )[462,463] {[464,465] if[467,469] ([470,471] !/~[471,472] ([472,473] typeof[473,479] name[480,485] ==/!=/===/!==[486,489] string[490,501|491,500]="undefined" )[501,502] )[502,503] return[504,510] name[511,514] ([514,515] name[515,520] )[520,521] ;[521,522] name[524,529] ([529,530] name[530,535] )[535,536] ;[536,537] }[538,539] function[540,548] name[549,554] ([554,555] name[555,560] )[560,561] {[562,563] for[565,568] ([569,570] ;[570,571] !/~[572,573] ([573,574] typeof[574,580] name[581,586] ==/!=/===/!==[587,590] string[591,602|592,601]="undefined" )[602,603] ;[603,604] )[605,606] name[607,612] =[613,614] name[615,618] ([618,619] name[619,624] )[624,625] ;[625,626] return[628,634] name[635,640] ;[640,641] }[642,643] [[644,645] null[645,649] ,[649,650] name[651,660] ,[660,661] num[662,663] ,[663,664] num[665,666] ,[666,667] string[668,670|669,669]="" ,[670,671] string[672,678|673,677]="text" ,[678,679] {[680,681] name[682,683] :[683,684] num[685,686] }[687,688] ,[688,689] true[690,694] ][694,695] .[695,696] name[696,703] ([703,704] function[704,712] ([713,714] name[714,719] )[719,720] {[721,722] name[724,727] .[727,728] name[728,732] ([732,733] name[733,739] ([739,740] name[740,747] ([747,748] name[748,753] )[753,754] )[754,755] )[755,756] ;[756,757] name[759,762] .[762,763] name[763,767] ([767,768] name[768,774] ([774,775] name[775,782] ([782,783] name[783,788] )[788,789] )[789,790] )[790,791] ;[791,792] name[794,797] .[797,798] name[798,802] ([802,803] name[803,809] ([809,810] name[810,817] ([817,818] name[818,823] )[823,824] )[824,825] )[825,826] ;[826,827] name[829,832] .[832,833] name[833,837] ([837,838] name[838,844] ([844,845] name[845,850] ([850,851] name[851,856] )[856,857] )[857,858] )[858,859] ;[859,860] }[861,862] )[862,863] ;[863,864] name[865,872] .[872,873] name[873,876] ([876,877] name[877,880] .[880,881] name[881,885] ([885,886] )[886,887] )[887,888] ;[888,889] end=890
```

## parses: tree

```
Program[0,890] sourceType="module"
  body[0]: VariableDeclaration[73,86] kind="var"
    declarations: VariableDeclarator[77,85]
      id: Identifier[77,80] name="log"
      init: ArrayExpression[83,85]
  body[1]: FunctionDeclaration[87,158]
    id: Identifier[96,99] name="hit"
    params: Identifier[100,105] name="value"
    body: BlockStatement[107,158]
      body[0]: ExpressionStatement[110,142]
        expression: CallExpression[110,141]
          callee: MemberExpression[110,118]
            object: Identifier[110,113] name="log"
            property: Identifier[114,118] name="push"
          arguments: BinaryExpression[119,140] operator="+"
            left: Literal[119,124] value="hit" raw="\"hit\""
            right: CallExpression[127,140]
              callee: Identifier[127,133] name="String"
              arguments: Identifier[134,139] name="value"
      body[1]: ReturnStatement[144,156]
        argument: Literal[151,155] value=true raw="true"
  body[2]: FunctionDeclaration[159,235]
    id: Identifier[168,173] name="other"
    params: Identifier[174,179] name="value"
    body: BlockStatement[181,235]
      body[0]: ExpressionStatement[184,218]
        expression: CallExpression[184,217]
          callee: MemberExpression[184,192]
            object: Identifier[184,187] name="log"
            property: Identifier[188,192] name="push"
          arguments: BinaryExpression[193,216] operator="+"
            left: Literal[193,200] value="other" raw="\"other\""
            right: CallExpression[203,216]
              callee: Identifier[203,209] name="String"
              arguments: Identifier[210,215] name="value"
      body[1]: ReturnStatement[220,233]
        argument: Literal[227,232] value=false raw="false"
  body[3]: FunctionDeclaration[236,337]
    id: Identifier[245,252] name="defined"
    params: Identifier[253,258] name="value"
    body: BlockStatement[260,337]
      body[0]: IfStatement[263,307]
        test: UnaryExpression[267,298] prefix operator="!"
          argument: BinaryExpression[269,297] operator="!=="
            left: UnaryExpression[269,281] prefix operator="typeof"
              argument: Identifier[276,281] name="value"
            right: Literal[286,297] value="undefined" raw="\"undefined\""
        consequent: ReturnStatement[300,307]
      body[1]: ExpressionStatement[309,320]
        expression: CallExpression[309,319]
          callee: Identifier[309,312] name="hit"
          arguments: Identifier[313,318] name="value"
      body[2]: ExpressionStatement[322,335]
        expression: CallExpression[322,334]
          callee: Identifier[322,327] name="other"
          arguments: Identifier[328,333] name="value"
  body[4]: FunctionDeclaration[338,439]
    id: Identifier[347,354] name="missing"
    params: Identifier[355,360] name="value"
    body: BlockStatement[362,439]
      body[0]: IfStatement[365,409]
        test: UnaryExpression[369,400] prefix operator="!"
          argument: BinaryExpression[371,399] operator="==="
            left: UnaryExpression[371,383] prefix operator="typeof"
              argument: Identifier[378,383] name="value"
            right: Literal[388,399] value="undefined" raw="\"undefined\""
        consequent: ReturnStatement[402,409]
      body[1]: ExpressionStatement[411,422]
        expression: CallExpression[411,421]
          callee: Identifier[411,414] name="hit"
          arguments: Identifier[415,420] name="value"
      body[2]: ExpressionStatement[424,437]
        expression: CallExpression[424,436]
          callee: Identifier[424,429] name="other"
          arguments: Identifier[430,435] name="value"
  body[5]: FunctionDeclaration[440,539]
    id: Identifier[449,456] name="returns"
    params: Identifier[457,462] name="value"
    body: BlockStatement[464,539]
      body[0]: IfStatement[467,522]
        test: UnaryExpression[471,502] prefix operator="!"
          argument: BinaryExpression[473,501] operator="!=="
            left: UnaryExpression[473,485] prefix operator="typeof"
              argument: Identifier[480,485] name="value"
            right: Literal[490,501] value="undefined" raw="\"undefined\""
        consequent: ReturnStatement[504,522]
          argument: CallExpression[511,521]
            callee: Identifier[511,514] name="hit"
            arguments: Identifier[515,520] name="value"
      body[1]: ExpressionStatement[524,537]
        expression: CallExpression[524,536]
          callee: Identifier[524,529] name="other"
          arguments: Identifier[530,535] name="value"
  body[6]: FunctionDeclaration[540,643]
    id: Identifier[549,554] name="loops"
    params: Identifier[555,560] name="value"
    body: BlockStatement[562,643]
      body[0]: ForStatement[565,626]
        test: UnaryExpression[572,603] prefix operator="!"
          argument: BinaryExpression[574,602] operator="!=="
            left: UnaryExpression[574,586] prefix operator="typeof"
              argument: Identifier[581,586] name="value"
            right: Literal[591,602] value="undefined" raw="\"undefined\""
        body: ExpressionStatement[607,626]
          expression: AssignmentExpression[607,625] operator="="
            left: Identifier[607,612] name="value"
            right: CallExpression[615,625]
              callee: Identifier[615,618] name="hit"
              arguments: Identifier[619,624] name="value"
      body[1]: ReturnStatement[628,641]
        argument: Identifier[635,640] name="value"
  body[7]: ExpressionStatement[644,864]
    expression: CallExpression[644,863]
      callee: MemberExpression[644,703]
        object: ArrayExpression[644,695]
          elements[0]: Literal[645,649] raw="null"
          elements[1]: Identifier[651,660] name="undefined"
          elements[2]: Literal[662,663] value=0 raw="0"
          elements[3]: Literal[665,666] value=1 raw="1"
          elements[4]: Literal[668,670] raw="\"\""
          elements[5]: Literal[672,678] value="text" raw="\"text\""
          elements[6]: ObjectExpression[680,688]
            properties: Property[682,686] kind="init"
              key: Identifier[682,683] name="a"
              value: Literal[685,686] value=1 raw="1"
          elements[7]: Literal[690,694] value=true raw="true"
        property: Identifier[696,703] name="forEach"
      arguments: FunctionExpression[704,862]
        params: Identifier[714,719] name="value"
        body: BlockStatement[721,862]
          body[0]: ExpressionStatement[724,757]
            expression: CallExpression[724,756]
              callee: MemberExpression[724,732]
                object: Identifier[724,727] name="log"
                property: Identifier[728,732] name="push"
              arguments: CallExpression[733,755]
                callee: Identifier[733,739] name="String"
                arguments: CallExpression[740,754]
                  callee: Identifier[740,747] name="defined"
                  arguments: Identifier[748,753] name="value"
          body[1]: ExpressionStatement[759,792]
            expression: CallExpression[759,791]
              callee: MemberExpression[759,767]
                object: Identifier[759,762] name="log"
                property: Identifier[763,767] name="push"
              arguments: CallExpression[768,790]
                callee: Identifier[768,774] name="String"
                arguments: CallExpression[775,789]
                  callee: Identifier[775,782] name="missing"
                  arguments: Identifier[783,788] name="value"
          body[2]: ExpressionStatement[794,827]
            expression: CallExpression[794,826]
              callee: MemberExpression[794,802]
                object: Identifier[794,797] name="log"
                property: Identifier[798,802] name="push"
              arguments: CallExpression[803,825]
                callee: Identifier[803,809] name="String"
                arguments: CallExpression[810,824]
                  callee: Identifier[810,817] name="returns"
                  arguments: Identifier[818,823] name="value"
          body[3]: ExpressionStatement[829,860]
            expression: CallExpression[829,859]
              callee: MemberExpression[829,837]
                object: Identifier[829,832] name="log"
                property: Identifier[833,837] name="push"
              arguments: CallExpression[838,858]
                callee: Identifier[838,844] name="String"
                arguments: CallExpression[845,857]
                  callee: Identifier[845,850] name="loops"
                  arguments: Identifier[851,856] name="value"
  body[8]: ExpressionStatement[865,889]
    expression: CallExpression[865,888]
      callee: MemberExpression[865,876]
        object: Identifier[865,872] name="console"
        property: Identifier[873,876] name="log"
      arguments: CallExpression[877,887]
        callee: MemberExpression[877,885]
          object: Identifier[877,880] name="log"
          property: Identifier[881,885] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function hit(value) {
  log.push("hit" + String(value));
  return true;
}
function other(value) {
  log.push("other" + String(value));
  return false;
}
function defined(value) {
  if (!(typeof value !== "undefined")) return;
  hit(value);
  other(value);
}
function missing(value) {
  if (!(typeof value === "undefined")) return;
  hit(value);
  other(value);
}
function returns(value) {
  if (!(typeof value !== "undefined")) return hit(value);
  other(value);
}
function loops(value) {
  for (;!(typeof value !== "undefined");) value = hit(value);
  return value;
}
[null, undefined, 0, 1, "", "text", { a: 1 }, true].forEach(function (value) {
  log.push(String(defined(value)));
  log.push(String(missing(value)));
  log.push(String(returns(value)));
  log.push(String(loops(value)));
});
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function hit(value){log.push("hit"+String(value));return true}function other(value){log.push("other"+String(value));return false}function defined(value){if(!(typeof value!=="undefined"))return;hit(value);other(value)}function missing(value){if(!(typeof value==="undefined"))return;hit(value);other(value)}function returns(value){if(!(typeof value!=="undefined"))return hit(value);other(value)}function loops(value){for(;!(typeof value!=="undefined");)value=hit(value);return value}[null,undefined,0,1,"","text",{a:1},true].forEach(function(value){log.push(String(defined(value)));log.push(String(missing(value)));log.push(String(returns(value)));log.push(String(loops(value)))});console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var log=[];function hit(e){return log.push("hit"+String(e)),!0}function other(e){return log.push("other"+String(e)),!1}function defined(e){if("u">typeof e)hit(e),other(e)}function missing(e){if("u"<typeof e)hit(e),other(e)}function returns(e){if("u"<typeof e)return hit(e);other(e)}function loops(e){for(;"u"<typeof e;)e=hit(e);return e}[null,void 0,0,1,"","text",{a:1},!0].forEach(function(e){log.push(String(defined(e))),log.push(String(missing(e))),log.push(String(returns(e))),log.push(String(loops(e)))}),console.log(log.join());
```

## prints {"mode":"minify","sourceType":"module","compress":{"passes":2},"mangle":{}}: code

```
var e=[];function u(u){return e.push("hit"+String(u)),!0}function n(u){return e.push("other"+String(u)),!1}[null,void 0,0,1,"","text",{a:1},!0].forEach(function(l){e.push(String(function(e){if(typeof e<"u")u(e),n(e)}(l))),e.push(String(function(e){if(typeof e>"u")u(e),n(e)}(l))),e.push(String(function(e){if(typeof e>"u")return u(e);n(e)}(l))),e.push(String(function(e){for(;typeof e>"u";)e=u(e);return e}(l)))}),console.log(e.join());
```

## prints {"mode":"copy"}: code

```
// The negated `typeof` relation an exit negates again flips back whole.
var log = [];
function hit(value) {
	log.push("hit" + String(value));
	return true;
}
function other(value) {
	log.push("other" + String(value));
	return false;
}
function defined(value) {
	if (!(typeof value !== "undefined")) return;
	hit(value);
	other(value);
}
function missing(value) {
	if (!(typeof value === "undefined")) return;
	hit(value);
	other(value);
}
function returns(value) {
	if (!(typeof value !== "undefined")) return hit(value);
	other(value);
}
function loops(value) {
	for (; !(typeof value !== "undefined"); ) value = hit(value);
	return value;
}
[null, undefined, 0, 1, "", "text", { a: 1 }, true].forEach(function (value) {
	log.push(String(defined(value)));
	log.push(String(missing(value)));
	log.push(String(returns(value)));
	log.push(String(loops(value)));
});
console.log(log.join());

```
