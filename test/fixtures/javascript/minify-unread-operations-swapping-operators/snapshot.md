## tokenizes: tokens

```
comment[0,80|2,80|0,2]// var[81,84] name[85,88] =[89,90] [[91,92] ][92,93] ;[93,94] function[95,103] name[104,108] ([108,109] name[109,114] )[114,115] {[116,117] name[119,122] .[122,123] name[123,127] ([127,128] string[128,134|129,133]="make" )[134,135] ;[135,136] return[138,144] name[145,150] ?[151,152] string[153,159|154,158]="made" :[160,161] name[162,167] ==/!=/===/!==[168,171] num[172,173] ?[174,175] num[176,177] :[178,179] name[180,185] ;[185,186] }[187,188] function[189,197] name[198,201] ([201,202] name[202,207] )[207,208] {[209,210] name[212,215] .[215,216] name[216,220] ([220,221] string[221,226|222,225]="hit" +/-[227,228] name[229,235] ([235,236] name[236,241] )[241,242] )[242,243] ;[243,244] return[246,252] true[253,257] ;[257,258] }[259,260] function[261,269] name[270,275] ([275,276] name[276,281] )[281,282] {[283,284] name[286,289] .[289,290] name[290,294] ([294,295] string[295,302|296,301]="other" +/-[303,304] name[305,311] ([311,312] name[312,317] )[317,318] )[318,319] ;[319,320] return[322,328] false[329,334] ;[334,335] }[336,337] function[338,346] name[347,351] ([351,352] name[352,357] )[357,358] {[359,360] !/~[362,363] name[363,368] ||[369,371] ([372,373] !/~[373,374] name[374,379] &&[380,382] name[383,386] ([386,387] name[387,392] )[392,393] )[393,394] ;[394,395] }[396,397] function[398,406] name[407,413] ([413,414] name[414,419] )[419,420] {[421,422] !/~[424,425] name[425,430] ||[431,433] ([434,435] name[435,440] ==/!=/===/!==[441,444] num[445,446] ?[447,448] name[449,453] ([453,454] name[454,459] )[459,460] :[461,462] name[463,468] ([468,469] name[469,474] )[474,475] )[475,476] ||[477,479] name[480,483] ([483,484] name[484,489] )[489,490] ;[490,491] }[492,493] function[494,502] name[503,509] ([509,510] name[510,515] )[515,516] {[517,518] var[520,523] name[524,528] ;[528,529] !/~[531,532] name[532,537] ||[538,540] ([541,542] ([542,543] name[543,547] =[548,549] name[550,554] ([554,555] name[555,560] )[560,561] )[561,562] ||[563,565] name[566,569] ([569,570] name[570,574] )[574,575] )[575,576] ;[576,577] return[579,585] name[586,590] ;[590,591] }[592,593] function[594,602] name[603,607] ([607,608] name[608,613] )[613,614] {[615,616] !/~[618,619] name[619,624] ||[625,627] ([628,629] ([629,630] name[630,635] ([635,636] name[636,641] )[641,642] ,[642,643] name[644,648] ([648,649] name[649,654] )[654,655] )[655,656] ||[657,659] name[660,663] ([663,664] name[664,669] )[669,670] )[670,671] ;[671,672] }[673,674] function[675,683] name[684,690] ([690,691] name[691,696] )[696,697] {[698,699] !/~[701,702] name[702,707] ||[708,710] ([711,712] !/~[712,713] name[713,717] ([717,718] name[718,723] )[723,724] &&[725,727] name[728,731] ([731,732] name[732,737] )[737,738] )[738,739] ;[739,740] }[741,742] [[743,744] null[744,748] ,[748,749] name[750,759] ,[759,760] num[761,762] ,[762,763] num[764,765] ,[765,766] string[767,769|768,768]="" ,[769,770] string[771,777|772,776]="text" ,[777,778] {[779,780] name[781,782] :[782,783] num[784,785] }[786,787] ,[787,788] true[789,793] ][793,794] .[794,795] name[795,802] ([802,803] function[803,811] ([812,813] name[813,818] )[818,819] {[820,821] name[823,826] .[826,827] name[827,831] ([831,832] name[832,838] ([838,839] name[839,843] ([843,844] name[844,849] )[849,850] )[850,851] )[851,852] ;[852,853] name[855,858] .[858,859] name[859,863] ([863,864] name[864,870] ([870,871] name[871,877] ([877,878] name[878,883] )[883,884] )[884,885] )[885,886] ;[886,887] name[889,892] .[892,893] name[893,897] ([897,898] name[898,904] ([904,905] name[905,911] ([911,912] name[912,917] )[917,918] )[918,919] )[919,920] ;[920,921] name[923,926] .[926,927] name[927,931] ([931,932] name[932,938] ([938,939] name[939,943] ([943,944] name[944,949] )[949,950] )[950,951] )[951,952] ;[952,953] name[955,958] .[958,959] name[959,963] ([963,964] name[964,970] ([970,971] name[971,977] ([977,978] name[978,983] )[983,984] )[984,985] )[985,986] ;[986,987] }[988,989] )[989,990] ;[990,991] name[992,999] .[999,1000] name[1000,1003] ([1003,1004] name[1004,1007] .[1007,1008] name[1008,1012] ([1012,1013] )[1013,1014] )[1014,1015] ;[1015,1016] end=1017
```

## parses: tree

```
Program[0,1017] sourceType="module"
  body[0]: VariableDeclaration[81,94] kind="var"
    declarations: VariableDeclarator[85,93]
      id: Identifier[85,88] name="log"
      init: ArrayExpression[91,93]
  body[1]: FunctionDeclaration[95,188]
    id: Identifier[104,108] name="make"
    params: Identifier[109,114] name="value"
    body: BlockStatement[116,188]
      body[0]: ExpressionStatement[119,136]
        expression: CallExpression[119,135]
          callee: MemberExpression[119,127]
            object: Identifier[119,122] name="log"
            property: Identifier[123,127] name="push"
          arguments: Literal[128,134] value="make" raw="\"make\""
      body[1]: ReturnStatement[138,186]
        argument: ConditionalExpression[145,185]
          test: Identifier[145,150] name="value"
          consequent: Literal[153,159] value="made" raw="\"made\""
          alternate: ConditionalExpression[162,185]
            test: BinaryExpression[162,173] operator="==="
              left: Identifier[162,167] name="value"
              right: Literal[172,173] value=0 raw="0"
            consequent: Literal[176,177] value=1 raw="1"
            alternate: Identifier[180,185] name="value"
  body[2]: FunctionDeclaration[189,260]
    id: Identifier[198,201] name="hit"
    params: Identifier[202,207] name="value"
    body: BlockStatement[209,260]
      body[0]: ExpressionStatement[212,244]
        expression: CallExpression[212,243]
          callee: MemberExpression[212,220]
            object: Identifier[212,215] name="log"
            property: Identifier[216,220] name="push"
          arguments: BinaryExpression[221,242] operator="+"
            left: Literal[221,226] value="hit" raw="\"hit\""
            right: CallExpression[229,242]
              callee: Identifier[229,235] name="String"
              arguments: Identifier[236,241] name="value"
      body[1]: ReturnStatement[246,258]
        argument: Literal[253,257] value=true raw="true"
  body[3]: FunctionDeclaration[261,337]
    id: Identifier[270,275] name="other"
    params: Identifier[276,281] name="value"
    body: BlockStatement[283,337]
      body[0]: ExpressionStatement[286,320]
        expression: CallExpression[286,319]
          callee: MemberExpression[286,294]
            object: Identifier[286,289] name="log"
            property: Identifier[290,294] name="push"
          arguments: BinaryExpression[295,318] operator="+"
            left: Literal[295,302] value="other" raw="\"other\""
            right: CallExpression[305,318]
              callee: Identifier[305,311] name="String"
              arguments: Identifier[312,317] name="value"
      body[1]: ReturnStatement[322,335]
        argument: Literal[329,334] value=false raw="false"
  body[4]: FunctionDeclaration[338,397]
    id: Identifier[347,351] name="same"
    params: Identifier[352,357] name="value"
    body: BlockStatement[359,397]
      body: ExpressionStatement[362,395]
        expression: LogicalExpression[362,394] operator="||"
          left: UnaryExpression[362,368] prefix operator="!"
            argument: Identifier[363,368] name="value"
          right: LogicalExpression[373,393] operator="&&"
            left: UnaryExpression[373,379] prefix operator="!"
              argument: Identifier[374,379] name="value"
            right: CallExpression[383,393]
              callee: Identifier[383,386] name="hit"
              arguments: Identifier[387,392] name="value"
  body[5]: FunctionDeclaration[398,493]
    id: Identifier[407,413] name="choice"
    params: Identifier[414,419] name="value"
    body: BlockStatement[421,493]
      body: ExpressionStatement[424,491]
        expression: LogicalExpression[424,490] operator="||"
          left: LogicalExpression[424,476] operator="||"
            left: UnaryExpression[424,430] prefix operator="!"
              argument: Identifier[425,430] name="value"
            right: ConditionalExpression[435,475]
              test: BinaryExpression[435,446] operator="==="
                left: Identifier[435,440] name="value"
                right: Literal[445,446] value=1 raw="1"
              consequent: CallExpression[449,460]
                callee: Identifier[449,453] name="make"
                arguments: Identifier[454,459] name="value"
              alternate: CallExpression[463,475]
                callee: Identifier[463,468] name="other"
                arguments: Identifier[469,474] name="value"
          right: CallExpression[480,490]
            callee: Identifier[480,483] name="hit"
            arguments: Identifier[484,489] name="value"
  body[6]: FunctionDeclaration[494,593]
    id: Identifier[503,509] name="writes"
    params: Identifier[510,515] name="value"
    body: BlockStatement[517,593]
      body[0]: VariableDeclaration[520,529] kind="var"
        declarations: VariableDeclarator[524,528]
          id: Identifier[524,528] name="made"
      body[1]: ExpressionStatement[531,577]
        expression: LogicalExpression[531,576] operator="||"
          left: UnaryExpression[531,537] prefix operator="!"
            argument: Identifier[532,537] name="value"
          right: LogicalExpression[542,575] operator="||"
            left: AssignmentExpression[543,561] operator="="
              left: Identifier[543,547] name="made"
              right: CallExpression[550,561]
                callee: Identifier[550,554] name="make"
                arguments: Identifier[555,560] name="value"
            right: CallExpression[566,575]
              callee: Identifier[566,569] name="hit"
              arguments: Identifier[570,574] name="made"
      body[2]: ReturnStatement[579,591]
        argument: Identifier[586,590] name="made"
  body[7]: FunctionDeclaration[594,674]
    id: Identifier[603,607] name="runs"
    params: Identifier[608,613] name="value"
    body: BlockStatement[615,674]
      body: ExpressionStatement[618,672]
        expression: LogicalExpression[618,671] operator="||"
          left: UnaryExpression[618,624] prefix operator="!"
            argument: Identifier[619,624] name="value"
          right: LogicalExpression[629,670] operator="||"
            left: SequenceExpression[630,655]
              expressions[0]: CallExpression[630,642]
                callee: Identifier[630,635] name="other"
                arguments: Identifier[636,641] name="value"
              expressions[1]: CallExpression[644,655]
                callee: Identifier[644,648] name="make"
                arguments: Identifier[649,654] name="value"
            right: CallExpression[660,670]
              callee: Identifier[660,663] name="hit"
              arguments: Identifier[664,669] name="value"
  body[8]: FunctionDeclaration[675,742]
    id: Identifier[684,690] name="nested"
    params: Identifier[691,696] name="value"
    body: BlockStatement[698,742]
      body: ExpressionStatement[701,740]
        expression: LogicalExpression[701,739] operator="||"
          left: UnaryExpression[701,707] prefix operator="!"
            argument: Identifier[702,707] name="value"
          right: LogicalExpression[712,738] operator="&&"
            left: UnaryExpression[712,724] prefix operator="!"
              argument: CallExpression[713,724]
                callee: Identifier[713,717] name="make"
                arguments: Identifier[718,723] name="value"
            right: CallExpression[728,738]
              callee: Identifier[728,731] name="hit"
              arguments: Identifier[732,737] name="value"
  body[9]: ExpressionStatement[743,991]
    expression: CallExpression[743,990]
      callee: MemberExpression[743,802]
        object: ArrayExpression[743,794]
          elements[0]: Literal[744,748] raw="null"
          elements[1]: Identifier[750,759] name="undefined"
          elements[2]: Literal[761,762] value=0 raw="0"
          elements[3]: Literal[764,765] value=1 raw="1"
          elements[4]: Literal[767,769] raw="\"\""
          elements[5]: Literal[771,777] value="text" raw="\"text\""
          elements[6]: ObjectExpression[779,787]
            properties: Property[781,785] kind="init"
              key: Identifier[781,782] name="a"
              value: Literal[784,785] value=1 raw="1"
          elements[7]: Literal[789,793] value=true raw="true"
        property: Identifier[795,802] name="forEach"
      arguments: FunctionExpression[803,989]
        params: Identifier[813,818] name="value"
        body: BlockStatement[820,989]
          body[0]: ExpressionStatement[823,853]
            expression: CallExpression[823,852]
              callee: MemberExpression[823,831]
                object: Identifier[823,826] name="log"
                property: Identifier[827,831] name="push"
              arguments: CallExpression[832,851]
                callee: Identifier[832,838] name="String"
                arguments: CallExpression[839,850]
                  callee: Identifier[839,843] name="same"
                  arguments: Identifier[844,849] name="value"
          body[1]: ExpressionStatement[855,887]
            expression: CallExpression[855,886]
              callee: MemberExpression[855,863]
                object: Identifier[855,858] name="log"
                property: Identifier[859,863] name="push"
              arguments: CallExpression[864,885]
                callee: Identifier[864,870] name="String"
                arguments: CallExpression[871,884]
                  callee: Identifier[871,877] name="choice"
                  arguments: Identifier[878,883] name="value"
          body[2]: ExpressionStatement[889,921]
            expression: CallExpression[889,920]
              callee: MemberExpression[889,897]
                object: Identifier[889,892] name="log"
                property: Identifier[893,897] name="push"
              arguments: CallExpression[898,919]
                callee: Identifier[898,904] name="String"
                arguments: CallExpression[905,918]
                  callee: Identifier[905,911] name="writes"
                  arguments: Identifier[912,917] name="value"
          body[3]: ExpressionStatement[923,953]
            expression: CallExpression[923,952]
              callee: MemberExpression[923,931]
                object: Identifier[923,926] name="log"
                property: Identifier[927,931] name="push"
              arguments: CallExpression[932,951]
                callee: Identifier[932,938] name="String"
                arguments: CallExpression[939,950]
                  callee: Identifier[939,943] name="runs"
                  arguments: Identifier[944,949] name="value"
          body[4]: ExpressionStatement[955,987]
            expression: CallExpression[955,986]
              callee: MemberExpression[955,963]
                object: Identifier[955,958] name="log"
                property: Identifier[959,963] name="push"
              arguments: CallExpression[964,985]
                callee: Identifier[964,970] name="String"
                arguments: CallExpression[971,984]
                  callee: Identifier[971,977] name="nested"
                  arguments: Identifier[978,983] name="value"
  body[10]: ExpressionStatement[992,1016]
    expression: CallExpression[992,1015]
      callee: MemberExpression[992,1003]
        object: Identifier[992,999] name="console"
        property: Identifier[1000,1003] name="log"
      arguments: CallExpression[1004,1014]
        callee: MemberExpression[1004,1012]
          object: Identifier[1004,1007] name="log"
          property: Identifier[1008,1012] name="join"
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
function other(value) {
  log.push("other" + String(value));
  return false;
}
function same(value) {
  !value || !value && hit(value);
}
function choice(value) {
  !value || (value === 1 ? make(value) : other(value)) || hit(value);
}
function writes(value) {
  var made;
  !value || ((made = make(value)) || hit(made));
  return made;
}
function runs(value) {
  !value || ((other(value), make(value)) || hit(value));
}
function nested(value) {
  !value || !make(value) && hit(value);
}
[null, undefined, 0, 1, "", "text", { a: 1 }, true].forEach(function (value) {
  log.push(String(same(value)));
  log.push(String(choice(value)));
  log.push(String(writes(value)));
  log.push(String(runs(value)));
  log.push(String(nested(value)));
});
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function make(value){log.push("make");return value?"made":value===0?1:value}function hit(value){log.push("hit"+String(value));return true}function other(value){log.push("other"+String(value));return false}function same(value){!value||!value&&hit(value)}function choice(value){!value||(value===1?make(value):other(value))||hit(value)}function writes(value){var made;!value||((made=make(value))||hit(made));return made}function runs(value){!value||((other(value),make(value))||hit(value))}function nested(value){!value||!make(value)&&hit(value)}[null,undefined,0,1,"","text",{a:1},true].forEach(function(value){log.push(String(same(value)));log.push(String(choice(value)));log.push(String(writes(value)));log.push(String(runs(value)));log.push(String(nested(value)))});console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var log=[];function make(e){return log.push("make"),e?"made":e===0?1:e}function hit(e){log.push("hit"+String(e));return!0}function other(e){log.push("other"+String(e));return!1}function same(e){e&&(e||hit(e))}function choice(e){!e||(e===1?make(e):other(e))||hit(e)}function writes(e){var u;return e&&((u=make(e))||hit(u)),u}function runs(e){e&&((other(e),make(e))||hit(e))}function nested(e){e&&(make(e)||hit(e))}[null,void 0,0,1,"","text",{a:1},!0].forEach(function(e){log.push(String(same(e))),log.push(String(choice(e))),log.push(String(writes(e))),log.push(String(runs(e))),log.push(String(nested(e)))}),console.log(log.join());
```

## prints {"mode":"minify","sourceType":"module","compress":{"passes":2},"mangle":{}}: code

```
var e=[];function u(u){return e.push("make"),u?"made":u===0?1:u}function a(u){e.push("hit"+String(u));return!0}function l(u){e.push("other"+String(u));return!1}[null,void 0,0,1,"","text",{a:1},!0].forEach(function(t){e.push(String(function(e){e&&(e||a(e))}(t))),e.push(String(function(e){!e||(e===1?u(e):l(e))||a(e)}(t))),e.push(String(function(e){var l;return e&&((l=u(e))||a(l)),l}(t))),e.push(String(function(e){e&&((l(e),u(e))||a(e))}(t))),e.push(String(function(e){e&&(u(e)||a(e))}(t)))}),console.log(e.join());
```

## prints {"mode":"copy"}: code

```
// An operand that swapped its own operator, or opens with `(`, keeps its group.
var log = [];
function make(value) {
	log.push("make");
	return value ? "made" : value === 0 ? 1 : value;
}
function hit(value) {
	log.push("hit" + String(value));
	return true;
}
function other(value) {
	log.push("other" + String(value));
	return false;
}
function same(value) {
	!value || (!value && hit(value));
}
function choice(value) {
	!value || (value === 1 ? make(value) : other(value)) || hit(value);
}
function writes(value) {
	var made;
	!value || ((made = make(value)) || hit(made));
	return made;
}
function runs(value) {
	!value || ((other(value), make(value)) || hit(value));
}
function nested(value) {
	!value || (!make(value) && hit(value));
}
[null, undefined, 0, 1, "", "text", { a: 1 }, true].forEach(function (value) {
	log.push(String(same(value)));
	log.push(String(choice(value)));
	log.push(String(writes(value)));
	log.push(String(runs(value)));
	log.push(String(nested(value)));
});
console.log(log.join());

```
