## tokenizes: tokens

```
comment[0,55|2,55|0,2]// var[56,59] name[60,64] =[65,66] string[67,73|68,72]="test" ;[73,74] if[75,77] ([78,79] name[79,83] ==/!=/===/!==[84,87] string[88,94|89,93]="test" )[94,95] {[96,97] var[99,102] name[103,107] =[108,109] string[110,116|111,115]="beef" ;[116,117] if[119,121] ([122,123] name[123,127] ==/!=/===/!==[128,131] string[132,138|133,137]="pork" )[138,139] name[140,147] .[147,148] name[148,151] ([151,152] string[152,165|153,164]="unreachable" )[165,166] ;[166,167] else[169,173] name[174,181] .[181,182] name[182,185] ([185,186] string[186,195|187,194]="reached" )[195,196] ;[196,197] }[198,199] function[200,208] name[209,215] ([215,216] )[216,217] {[218,219] var[221,224] name[225,229] =[230,231] string[232,235|233,234]="a" ;[235,236] return[238,244] name[245,249] +/-[250,251] string[252,255|253,254]="b" ;[255,256] }[257,258] name[259,266] .[266,267] name[267,270] ([270,271] name[271,277] ([277,278] )[278,279] )[279,280] ;[280,281] comment[282,352|284,352|282,284]// function[353,361] name[362,366] ([366,367] )[367,368] {[369,370] this[372,376] .[376,377] name[377,378] =[379,380] num[381,382] ;[382,383] }[384,385] new[386,389] name[390,394] ([394,395] )[395,396] ;[396,397] name[398,405] .[405,406] name[406,409] ([409,410] ([412,413] function[413,421] ([422,423] )[423,424] {[425,426] return[429,435] new[436,439] name[440,444] ([444,445] num[445,446] )[446,447] ;[447,448] }[450,451] )[451,452] ([452,453] )[453,454] .[454,455] name[455,456] )[457,458] ;[458,459] comment[460,507|462,507|460,462]// var[508,511] name[512,516] =[517,518] num[519,520] ;[520,521] var[522,525] name[526,531] =[532,533] [[534,535] ][535,536] ;[536,537] name[538,545] .[545,546] name[546,549] ([549,550] ([552,553] function[553,561] ([562,563] )[563,564] {[565,566] name[569,572] ([572,573] string[573,580|574,579]="first" )[580,581] ;[581,582] return[585,591] true[592,596] &&[597,599] ([600,601] name[601,605] ?[606,607] name[608,611] ([611,612] num[612,613] ,[613,614] num[615,616] )[616,617] :[618,619] name[620,623] ([623,624] string[624,632|625,631]="second" )[632,633] )[633,634] ;[634,635] }[637,638] )[638,639] ([639,640] )[640,641] ,[641,642] name[644,649] .[649,650] name[650,654] ([654,655] )[655,656] )[657,658] ;[658,659] function[660,668] name[669,672] ([672,673] name[673,678] )[678,679] {[680,681] name[683,688] .[688,689] name[689,693] ([693,694] name[694,699] )[699,700] ;[700,701] return[703,709] name[710,715] ;[715,716] }[717,718] comment[719,756|721,756|719,721]// function[757,765] name[766,772] ([772,773] name[773,777] )[777,778] {[779,780] var[782,785] name[786,791] =[792,793] name[794,798] ([798,799] )[799,800] ;[800,801] return[803,809] name[810,815] ==/!=/===/!==[816,819] string[820,826|821,825]="pork" ;[826,827] }[828,829] name[830,837] .[837,838] name[838,841] ([841,842] name[842,848] ([848,849] function[849,857] ([858,859] )[859,860] {[861,862] return[864,870] string[871,877|872,876]="pork" ;[877,878] }[879,880] )[880,881] )[881,882] ;[882,883] end=884
```

## parses: tree

```
Program[0,884] sourceType="module"
  body[0]: VariableDeclaration[56,74] kind="var"
    declarations: VariableDeclarator[60,73]
      id: Identifier[60,64] name="kind"
      init: Literal[67,73] value="test" raw="\"test\""
  body[1]: IfStatement[75,199]
    test: BinaryExpression[79,94] operator="==="
      left: Identifier[79,83] name="kind"
      right: Literal[88,94] value="test" raw="\"test\""
    consequent: BlockStatement[96,199]
      body[0]: VariableDeclaration[99,117] kind="var"
        declarations: VariableDeclarator[103,116]
          id: Identifier[103,107] name="meat"
          init: Literal[110,116] value="beef" raw="\"beef\""
      body[1]: IfStatement[119,197]
        test: BinaryExpression[123,138] operator="==="
          left: Identifier[123,127] name="meat"
          right: Literal[132,138] value="pork" raw="\"pork\""
        consequent: ExpressionStatement[140,167]
          expression: CallExpression[140,166]
            callee: MemberExpression[140,151]
              object: Identifier[140,147] name="console"
              property: Identifier[148,151] name="log"
            arguments: Literal[152,165] value="unreachable" raw="\"unreachable\""
        alternate: ExpressionStatement[174,197]
          expression: CallExpression[174,196]
            callee: MemberExpression[174,185]
              object: Identifier[174,181] name="console"
              property: Identifier[182,185] name="log"
            arguments: Literal[186,195] value="reached" raw="\"reached\""
  body[2]: FunctionDeclaration[200,258]
    id: Identifier[209,215] name="joined"
    body: BlockStatement[218,258]
      body[0]: VariableDeclaration[221,236] kind="var"
        declarations: VariableDeclarator[225,235]
          id: Identifier[225,229] name="part"
          init: Literal[232,235] value="a" raw="\"a\""
      body[1]: ReturnStatement[238,256]
        argument: BinaryExpression[245,255] operator="+"
          left: Identifier[245,249] name="part"
          right: Literal[252,255] value="b" raw="\"b\""
  body[3]: ExpressionStatement[259,281]
    expression: CallExpression[259,280]
      callee: MemberExpression[259,270]
        object: Identifier[259,266] name="console"
        property: Identifier[267,270] name="log"
      arguments: CallExpression[271,279]
        callee: Identifier[271,277] name="joined"
  body[4]: FunctionDeclaration[353,385]
    id: Identifier[362,366] name="Made"
    body: BlockStatement[369,385]
      body: ExpressionStatement[372,383]
        expression: AssignmentExpression[372,382] operator="="
          left: MemberExpression[372,378]
            object: ThisExpression[372,376]
            property: Identifier[377,378] name="x"
          right: Literal[381,382] value=1 raw="1"
  body[5]: ExpressionStatement[386,397]
    expression: NewExpression[386,396]
      callee: Identifier[390,394] name="Made"
  body[6]: ExpressionStatement[398,459]
    expression: CallExpression[398,458]
      callee: MemberExpression[398,409]
        object: Identifier[398,405] name="console"
        property: Identifier[406,409] name="log"
      arguments: MemberExpression[412,456]
        object: CallExpression[412,454]
          callee: FunctionExpression[413,451]
            body: BlockStatement[425,451]
              body: ReturnStatement[429,448]
                argument: NewExpression[436,447]
                  callee: Identifier[440,444] name="Made"
                  arguments: Literal[445,446] value=0 raw="0"
        property: Identifier[455,456] name="x"
  body[7]: VariableDeclaration[508,521] kind="var"
    declarations: VariableDeclarator[512,520]
      id: Identifier[512,516] name="flag"
      init: Literal[519,520] value=0 raw="0"
  body[8]: VariableDeclaration[522,537] kind="var"
    declarations: VariableDeclarator[526,536]
      id: Identifier[526,531] name="calls"
      init: ArrayExpression[534,536]
  body[9]: ExpressionStatement[538,659]
    expression: CallExpression[538,658]
      callee: MemberExpression[538,549]
        object: Identifier[538,545] name="console"
        property: Identifier[546,549] name="log"
      arguments[0]: CallExpression[552,641]
        callee: FunctionExpression[553,638]
          body: BlockStatement[565,638]
            body[0]: ExpressionStatement[569,582]
              expression: CallExpression[569,581]
                callee: Identifier[569,572] name="log"
                arguments: Literal[573,580] value="first" raw="\"first\""
            body[1]: ReturnStatement[585,635]
              argument: LogicalExpression[592,634] operator="&&"
                left: Literal[592,596] value=true raw="true"
                right: ConditionalExpression[601,633]
                  test: Identifier[601,605] name="flag"
                  consequent: CallExpression[608,617]
                    callee: Identifier[608,611] name="log"
                    arguments[0]: Literal[612,613] value=1 raw="1"
                    arguments[1]: Literal[615,616] value=2 raw="2"
                  alternate: CallExpression[620,633]
                    callee: Identifier[620,623] name="log"
                    arguments: Literal[624,632] value="second" raw="\"second\""
      arguments[1]: CallExpression[644,656]
        callee: MemberExpression[644,654]
          object: Identifier[644,649] name="calls"
          property: Identifier[650,654] name="join"
  body[10]: FunctionDeclaration[660,718]
    id: Identifier[669,672] name="log"
    params: Identifier[673,678] name="value"
    body: BlockStatement[680,718]
      body[0]: ExpressionStatement[683,701]
        expression: CallExpression[683,700]
          callee: MemberExpression[683,693]
            object: Identifier[683,688] name="calls"
            property: Identifier[689,693] name="push"
          arguments: Identifier[694,699] name="value"
      body[1]: ReturnStatement[703,716]
        argument: Identifier[710,715] name="value"
  body[11]: FunctionDeclaration[757,829]
    id: Identifier[766,772] name="called"
    params: Identifier[773,777] name="read"
    body: BlockStatement[779,829]
      body[0]: VariableDeclaration[782,801] kind="var"
        declarations: VariableDeclarator[786,800]
          id: Identifier[786,791] name="value"
          init: CallExpression[794,800]
            callee: Identifier[794,798] name="read"
      body[1]: ReturnStatement[803,827]
        argument: BinaryExpression[810,826] operator="==="
          left: Identifier[810,815] name="value"
          right: Literal[820,826] value="pork" raw="\"pork\""
  body[12]: ExpressionStatement[830,883]
    expression: CallExpression[830,882]
      callee: MemberExpression[830,841]
        object: Identifier[830,837] name="console"
        property: Identifier[838,841] name="log"
      arguments: CallExpression[842,881]
        callee: Identifier[842,848] name="called"
        arguments: FunctionExpression[849,880]
          body: BlockStatement[861,880]
            body: ReturnStatement[864,878]
              argument: Literal[871,877] value="pork" raw="\"pork\""
```

## prints {"mode":"beautify"}: code

```
var kind = "test";
if (kind === "test") {
  var meat = "beef";
  if (meat === "pork") console.log("unreachable"); else console.log("reached");
}
function joined() {
  var part = "a";
  return part + "b";
}
console.log(joined());
function Made() {
  this.x = 1;
}
new Made;
console.log(
  function() {
    return new Made(0);
  }()
    .x
);
var flag = 0;
var calls = [];
console.log(
  function() {
    log("first");
    return true && (flag ? log(1, 2) : log("second"));
  }(),
  calls.join()
);
function log(value) {
  calls.push(value);
  return value;
}
function called(read) {
  var value = read();
  return value === "pork";
}
console.log(
  called(
    function() {
      return "pork";
    }
  )
);
```

## prints {"mode":"minify"}: code

```
var kind="test";if(kind==="test"){var meat="beef";if(meat==="pork")console.log("unreachable");else console.log("reached")}function joined(){var part="a";return part+"b"}console.log(joined());function Made(){this.x=1}new Made;console.log(function(){return new Made(0)}().x);var flag=0;var calls=[];console.log(function(){log("first");return true&&(flag?log(1,2):log("second"))}(),calls.join());function log(value){calls.push(value);return value}function called(read){var value=read();return value==="pork"}console.log(called(function(){return"pork"}));
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
console.log("reached"),console.log("ab");function e(){this.x=1}new e,console.log((new e).x);var o=[];console.log((l("first"),l("second")),o.join());function l(e){return o.push(e),e}console.log(!0);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var kind="test";if(kind==="test"){var meat="beef";console.log(meat==="pork"?"unreachable":"reached")}function joined(){return"ab"}console.log(joined());function Made(){this.x=1}new Made,console.log((new Made).x);var flag=0,calls=[];console.log((log("first"),(flag?log(1):log("second"))),calls.join());function log(value){return calls.push(value),value}function called(read){return read()==="pork"}console.log(called(function(){return"pork"}));
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
console.log("reached");function joined(){return"ab"}console.log(joined());function Made(){this.x=1}new Made,console.log(function(){return new Made}().x);var calls=[];console.log(function(){return log("first"),log("second")}(),calls.join());function log(value){return calls.push(value),value}function called(read){return read()==="pork"}console.log(called(function(){return"pork"}));
```

## prints {"mode":"copy"}: code

```
// A literal moved to its one read folds what reads it.
var kind = "test";
if (kind === "test") {
	var meat = "beef";
	if (meat === "pork") console.log("unreachable");
	else console.log("reached");
}
function joined() {
	var part = "a";
	return part + "b";
}
console.log(joined());
// A `new` printing no argument keeps its parentheses before a member.
function Made() {
	this.x = 1;
}
new Made();
console.log(
	(function () {
		return new Made(0);
	})().x
);
// What runs before the value prints before it.
var flag = 0;
var calls = [];
console.log(
	(function () {
		log("first");
		return true && (flag ? log(1, 2) : log("second"));
	})(),
	calls.join()
);
function log(value) {
	calls.push(value);
	return value;
}
// A value that runs something stays.
function called(read) {
	var value = read();
	return value === "pork";
}
console.log(called(function () {
	return "pork";
}));

```
