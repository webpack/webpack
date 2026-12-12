## tokenizes: tokens

```
comment[0,74|2,74|0,2]// comment[75,108|77,108|75,77]// var[109,112] name[113,116] =[117,118] [[119,120] ][120,121] ;[121,122] function[123,131] name[132,136] ([136,137] name[137,141] )[141,142] {[143,144] name[146,149] .[149,150] name[150,154] ([154,155] name[155,159] )[159,160] ;[160,161] return[163,169] name[170,174] ;[174,175] }[176,177] function[178,186] name[187,194] ([194,195] name[195,199] )[199,200] {[201,202] var[204,207] name[208,216] =[217,218] name[219,223] [[223,224] num[224,225] ][225,226] ;[226,227] if[229,231] ([232,233] name[233,241] )[241,242] var[243,246] name[247,253] =[254,255] name[256,264] ([264,265] string[265,275|266,274]="required" )[275,276] ;[276,277] }[278,279] function[280,288] name[289,297] ([297,298] name[298,302] )[302,303] {[304,305] if[307,309] ([310,311] name[311,315] )[315,316] var[317,320] name[321,326] =[327,328] name[329,333] ([333,334] string[334,340|335,339]="then" )[340,341] ;[341,342] else[344,348] var[349,352] name[353,359] =[360,361] name[362,366] ([366,367] string[367,373|368,372]="else" )[373,374] ;[374,375] }[376,377] function[378,386] name[387,396] ([396,397] name[397,401] )[401,402] {[403,404] if[406,408] ([409,410] name[410,414] )[414,415] var[416,419] name[420,426] =[427,428] num[429,430] ;[430,431] else[433,437] name[438,442] ([442,443] string[443,449|444,448]="else" )[449,450] ;[450,451] }[452,453] function[454,462] name[463,469] ([469,470] name[470,475] ,[475,476] name[477,482] )[482,483] {[484,485] if[487,489] ([490,491] name[491,496] )[496,497] if[500,502] ([503,504] name[504,509] )[509,510] var[511,514] name[515,520] =[521,522] name[523,527] ([527,528] string[528,535|529,534]="inner" )[535,536] ;[536,537] else[540,544] name[545,549] ([549,550] string[550,560|551,559]="dangling" )[560,561] ;[561,562] }[563,564] comment[565,623|567,623|565,567]// function[624,632] name[633,637] ([637,638] name[638,642] )[642,643] {[644,645] if[647,649] ([650,651] name[651,655] )[655,656] var[657,660] name[661,666] =[667,668] name[669,673] ([673,674] string[674,680|675,679]="read" )[680,681] ;[681,682] return[684,690] name[691,696] ;[696,697] }[698,699] function[700,708] name[709,713] ([713,714] name[714,718] )[718,719] {[720,721] if[723,725] ([726,727] name[727,731] )[731,732] var[733,736] name[737,741] =[742,743] name[744,748] ([748,749] string[749,755|750,754]="gone" )[755,756] ,[756,757] name[760,765] =[766,767] num[768,769] ;[769,770] return[772,778] name[779,784] ;[784,785] }[786,787] name[788,795] ([795,796] [[796,797] num[797,798] ,[798,799] num[800,801] ,[801,802] name[803,807] ][807,808] )[808,809] ;[809,810] name[811,819] ([819,820] num[820,821] )[821,822] ;[822,823] name[824,832] ([832,833] num[833,834] )[834,835] ;[835,836] name[837,846] ([846,847] num[847,848] )[848,849] ;[849,850] name[851,857] ([857,858] num[858,859] ,[859,860] num[861,862] )[862,863] ;[863,864] name[865,872] .[872,873] name[873,876] ([876,877] name[877,881] ([881,882] num[882,883] )[883,884] ,[884,885] name[886,890] ([890,891] num[891,892] )[892,893] ,[893,894] name[895,899] ([899,900] num[900,901] )[901,902] ,[902,903] name[904,908] ([908,909] num[909,910] )[910,911] ,[911,912] name[913,916] )[916,917] ;[917,918] end=919
```

## parses: tree

```
Program[0,919] sourceType="module"
  body[0]: VariableDeclaration[109,122] kind="var"
    declarations: VariableDeclarator[113,121]
      id: Identifier[113,116] name="log"
      init: ArrayExpression[119,121]
  body[1]: FunctionDeclaration[123,177]
    id: Identifier[132,136] name="step"
    params: Identifier[137,141] name="name"
    body: BlockStatement[143,177]
      body[0]: ExpressionStatement[146,161]
        expression: CallExpression[146,160]
          callee: MemberExpression[146,154]
            object: Identifier[146,149] name="log"
            property: Identifier[150,154] name="push"
          arguments: Identifier[155,159] name="name"
      body[1]: ReturnStatement[163,175]
        argument: Identifier[170,174] name="name"
  body[2]: FunctionDeclaration[178,279]
    id: Identifier[187,194] name="runtime"
    params: Identifier[195,199] name="data"
    body: BlockStatement[201,279]
      body[0]: VariableDeclaration[204,227] kind="var"
        declarations: VariableDeclarator[208,226]
          id: Identifier[208,216] name="callback"
          init: MemberExpression[219,226] computed
            object: Identifier[219,223] name="data"
            property: Literal[224,225] value=2 raw="2"
      body[1]: IfStatement[229,277]
        test: Identifier[233,241] name="callback"
        consequent: VariableDeclaration[243,277] kind="var"
          declarations: VariableDeclarator[247,276]
            id: Identifier[247,253] name="result"
            init: CallExpression[256,276]
              callee: Identifier[256,264] name="callback"
              arguments: Literal[265,275] value="required" raw="\"required\""
  body[3]: FunctionDeclaration[280,377]
    id: Identifier[289,297] name="branches"
    params: Identifier[298,302] name="test"
    body: BlockStatement[304,377]
      body: IfStatement[307,375]
        test: Identifier[311,315] name="test"
        consequent: VariableDeclaration[317,342] kind="var"
          declarations: VariableDeclarator[321,341]
            id: Identifier[321,326] name="first"
            init: CallExpression[329,341]
              callee: Identifier[329,333] name="step"
              arguments: Literal[334,340] value="then" raw="\"then\""
        alternate: VariableDeclaration[349,375] kind="var"
          declarations: VariableDeclarator[353,374]
            id: Identifier[353,359] name="second"
            init: CallExpression[362,374]
              callee: Identifier[362,366] name="step"
              arguments: Literal[367,373] value="else" raw="\"else\""
  body[4]: FunctionDeclaration[378,453]
    id: Identifier[387,396] name="constants"
    params: Identifier[397,401] name="test"
    body: BlockStatement[403,453]
      body: IfStatement[406,451]
        test: Identifier[410,414] name="test"
        consequent: VariableDeclaration[416,431] kind="var"
          declarations: VariableDeclarator[420,430]
            id: Identifier[420,426] name="unused"
            init: Literal[429,430] value=1 raw="1"
        alternate: ExpressionStatement[438,451]
          expression: CallExpression[438,450]
            callee: Identifier[438,442] name="step"
            arguments: Literal[443,449] value="else" raw="\"else\""
  body[5]: FunctionDeclaration[454,564]
    id: Identifier[463,469] name="nested"
    params[0]: Identifier[470,475] name="outer"
    params[1]: Identifier[477,482] name="inner"
    body: BlockStatement[484,564]
      body: IfStatement[487,562]
        test: Identifier[491,496] name="outer"
        consequent: IfStatement[500,562]
          test: Identifier[504,509] name="inner"
          consequent: VariableDeclaration[511,537] kind="var"
            declarations: VariableDeclarator[515,536]
              id: Identifier[515,520] name="value"
              init: CallExpression[523,536]
                callee: Identifier[523,527] name="step"
                arguments: Literal[528,535] value="inner" raw="\"inner\""
          alternate: ExpressionStatement[545,562]
            expression: CallExpression[545,561]
              callee: Identifier[545,549] name="step"
              arguments: Literal[550,560] value="dangling" raw="\"dangling\""
  body[6]: FunctionDeclaration[624,699]
    id: Identifier[633,637] name="read"
    params: Identifier[638,642] name="test"
    body: BlockStatement[644,699]
      body[0]: IfStatement[647,682]
        test: Identifier[651,655] name="test"
        consequent: VariableDeclaration[657,682] kind="var"
          declarations: VariableDeclarator[661,681]
            id: Identifier[661,666] name="value"
            init: CallExpression[669,681]
              callee: Identifier[669,673] name="step"
              arguments: Literal[674,680] value="read" raw="\"read\""
      body[1]: ReturnStatement[684,697]
        argument: Identifier[691,696] name="value"
  body[7]: FunctionDeclaration[700,787]
    id: Identifier[709,713] name="kept"
    params: Identifier[714,718] name="test"
    body: BlockStatement[720,787]
      body[0]: IfStatement[723,770]
        test: Identifier[727,731] name="test"
        consequent: VariableDeclaration[733,770] kind="var"
          declarations[0]: VariableDeclarator[737,756]
            id: Identifier[737,741] name="gone"
            init: CallExpression[744,756]
              callee: Identifier[744,748] name="step"
              arguments: Literal[749,755] value="gone" raw="\"gone\""
          declarations[1]: VariableDeclarator[760,769]
            id: Identifier[760,765] name="value"
            init: Literal[768,769] value=2 raw="2"
      body[1]: ReturnStatement[772,785]
        argument: Identifier[779,784] name="value"
  body[8]: ExpressionStatement[788,810]
    expression: CallExpression[788,809]
      callee: Identifier[788,795] name="runtime"
      arguments: ArrayExpression[796,808]
        elements[0]: Literal[797,798] value=0 raw="0"
        elements[1]: Literal[800,801] value=0 raw="0"
        elements[2]: Identifier[803,807] name="step"
  body[9]: ExpressionStatement[811,823]
    expression: CallExpression[811,822]
      callee: Identifier[811,819] name="branches"
      arguments: Literal[820,821] value=1 raw="1"
  body[10]: ExpressionStatement[824,836]
    expression: CallExpression[824,835]
      callee: Identifier[824,832] name="branches"
      arguments: Literal[833,834] value=0 raw="0"
  body[11]: ExpressionStatement[837,850]
    expression: CallExpression[837,849]
      callee: Identifier[837,846] name="constants"
      arguments: Literal[847,848] value=0 raw="0"
  body[12]: ExpressionStatement[851,864]
    expression: CallExpression[851,863]
      callee: Identifier[851,857] name="nested"
      arguments[0]: Literal[858,859] value=1 raw="1"
      arguments[1]: Literal[861,862] value=0 raw="0"
  body[13]: ExpressionStatement[865,918]
    expression: CallExpression[865,917]
      callee: MemberExpression[865,876]
        object: Identifier[865,872] name="console"
        property: Identifier[873,876] name="log"
      arguments[0]: CallExpression[877,884]
        callee: Identifier[877,881] name="read"
        arguments: Literal[882,883] value=1 raw="1"
      arguments[1]: CallExpression[886,893]
        callee: Identifier[886,890] name="read"
        arguments: Literal[891,892] value=0 raw="0"
      arguments[2]: CallExpression[895,902]
        callee: Identifier[895,899] name="kept"
        arguments: Literal[900,901] value=1 raw="1"
      arguments[3]: CallExpression[904,911]
        callee: Identifier[904,908] name="kept"
        arguments: Literal[909,910] value=0 raw="0"
      arguments[4]: Identifier[913,916] name="log"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function step(name) {
  log.push(name);
  return name;
}
function runtime(data) {
  var callback = data[2];
  if (callback) var result = callback("required");
}
function branches(test) {
  if (test) var first = step("then"); else var second = step("else");
}
function constants(test) {
  if (test) var unused = 1; else step("else");
}
function nested(outer, inner) {
  if (outer) if (inner) var value = step("inner"); else step("dangling");
}
function read(test) {
  if (test) var value = step("read");
  return value;
}
function kept(test) {
  if (test) var gone = step("gone"), value = 2;
  return value;
}
runtime([0, 0, step]);
branches(1);
branches(0);
constants(0);
nested(1, 0);
console.log(read(1), read(0), kept(1), kept(0), log);
```

## prints {"mode":"minify"}: code

```
var log=[];function step(name){log.push(name);return name}function runtime(data){var callback=data[2];if(callback)var result=callback("required")}function branches(test){if(test)var first=step("then");else var second=step("else")}function constants(test){if(test)var unused=1;else step("else")}function nested(outer,inner){if(outer)if(inner)var value=step("inner");else step("dangling")}function read(test){if(test)var value=step("read");return value}function kept(test){if(test)var gone=step("gone"),value=2;return value}runtime([0,0,step]);branches(1);branches(0);constants(0);nested(1,0);console.log(read(1),read(0),kept(1),kept(0),log);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function step(name){return log.push(name),name}function runtime(data){var callback=data[2];if(callback)callback("required")}function branches(test){if(test)step("then");else step("else")}function constants(test){if(!test)step("else")}function nested(outer,inner){if(outer)if(inner)step("inner");else step("dangling")}function read(test){if(test)var value=step("read");return value}function kept(test){if(test){step("gone");var value=2}return value}runtime([0,0,step]),branches(1),branches(0),constants(0),nested(1,0),console.log(read(1),read(0),kept(1),kept(0),log);
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":true}: code

```
var log=[];function step(e){return log.push(e),e}function branches(e){if(e)step("then");else step("else")}function read(e){if(e)var t=step("read");return t}function kept(e){if(e){step("gone");var t=2}return t}!function(e){var t=e[2];if(t)t("required")}([0,0,step]),branches(1),branches(0),step("else");step("dangling");console.log(read(1),read(0),kept(1),kept(0),log);
```

## prints {"mode":"copy"}: code

```
// A `var` an `if` holds as a branch, nothing reading it, goes as a list's
// does, its value still running.
var log = [];
function step(name) {
	log.push(name);
	return name;
}
function runtime(data) {
	var callback = data[2];
	if (callback) var result = callback("required");
}
function branches(test) {
	if (test) var first = step("then");
	else var second = step("else");
}
function constants(test) {
	if (test) var unused = 1;
	else step("else");
}
function nested(outer, inner) {
	if (outer)
		if (inner) var value = step("inner");
		else step("dangling");
}
// One read later, or beside another kept, keeps its name.
function read(test) {
	if (test) var value = step("read");
	return value;
}
function kept(test) {
	if (test) var gone = step("gone"),
		value = 2;
	return value;
}
runtime([0, 0, step]);
branches(1);
branches(0);
constants(0);
nested(1, 0);
console.log(read(1), read(0), kept(1), kept(0), log);

```
