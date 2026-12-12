## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,30] )[30,31] {[32,33] name[35,38] .[38,39] name[39,43] ([43,44] name[44,48] .[48,49] name[49,58] ([58,59] name[59,64] )[64,65] )[65,66] ;[66,67] return[69,75] name[76,81] ;[81,82] }[83,84] comment[85,160|87,160|85,87]// function[161,169] name[170,177] ([177,178] name[178,179] )[179,180] {[181,182] name[184,185] =[186,187] {[188,189] name[190,191] :[191,192] name[193,194] }[195,196] ;[196,197] return[199,205] name[206,207] ;[207,208] }[209,210] function[211,219] name[220,226] ([226,227] name[227,228] )[228,229] {[230,231] name[233,234] =[235,236] {[237,238] name[239,240] :[240,241] name[242,243] }[244,245] ;[245,246] name[248,249] ([249,250] name[250,251] )[251,252] ;[252,253] }[254,255] function[256,264] name[265,273] ([273,274] name[274,275] )[275,276] {[277,278] name[280,281] =[282,283] {[284,285] name[286,287] :[287,288] name[289,290] }[291,292] ;[292,293] name[295,296] .[296,297] name[297,301] =[302,303] name[304,305] ;[305,306] }[307,308] function[309,317] name[318,324] ([324,325] name[325,326] )[326,327] {[328,329] name[331,332] =[333,334] {[335,336] name[337,338] :[338,339] name[340,341] }[342,343] ;[343,344] throw[346,351] name[352,353] ;[353,354] }[355,356] comment[357,434|359,434|357,359]// function[435,443] name[444,449] ([449,450] name[450,451] )[451,452] {[453,454] name[456,457] =[458,459] {[460,461] name[462,463] :[463,464] name[465,466] ,[466,467] name[468,469] :[469,470] name[471,472] }[473,474] ;[474,475] name[477,478] .[478,479] name[479,480] ([480,481] name[481,482] .[482,483] name[483,484] )[484,485] ;[485,486] }[487,488] for[489,492] ([493,494] var[494,497] name[498,499] =[500,501] num[502,503] ;[503,504] name[505,506] </>/<=/>=[507,508] num[509,510] ;[510,511] name[512,513] ++/--[513,515] )[515,516] {[517,518] name[520,521] ([521,522] name[522,529] ([529,530] name[530,531] )[531,532] )[532,533] ;[533,534] name[536,542] ([542,543] name[543,544] )[544,545] ;[545,546] name[548,556] ([556,557] name[557,558] )[558,559] ;[559,560] name[562,563] ([563,564] name[564,565] .[565,566] name[566,570] )[570,571] ;[571,572] try[574,577] {[578,579] name[582,588] ([588,589] name[589,590] )[590,591] ;[591,592] }[594,595] catch[596,601] ([602,603] name[603,604] )[604,605] {[606,607] name[610,611] ([611,612] name[612,613] )[613,614] ;[614,615] }[617,618] name[620,625] ([625,626] name[626,627] )[627,628] ;[628,629] }[630,631] name[632,639] .[639,640] name[640,643] ([643,644] name[644,647] .[647,648] name[648,652] ([652,653] )[653,654] )[654,655] ;[655,656] end=657
```

## parses: tree

```
Program[0,657] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,84]
    id: Identifier[23,24] name="h"
    params: Identifier[25,30] name="value"
    body: BlockStatement[32,84]
      body[0]: ExpressionStatement[35,67]
        expression: CallExpression[35,66]
          callee: MemberExpression[35,43]
            object: Identifier[35,38] name="log"
            property: Identifier[39,43] name="push"
          arguments: CallExpression[44,65]
            callee: MemberExpression[44,58]
              object: Identifier[44,48] name="JSON"
              property: Identifier[49,58] name="stringify"
            arguments: Identifier[59,64] name="value"
      body[1]: ReturnStatement[69,82]
        argument: Identifier[76,81] name="value"
  body[2]: FunctionDeclaration[161,210]
    id: Identifier[170,177] name="wrapped"
    params: Identifier[178,179] name="s"
    body: BlockStatement[181,210]
      body[0]: ExpressionStatement[184,197]
        expression: AssignmentExpression[184,196] operator="="
          left: Identifier[184,185] name="s"
          right: ObjectExpression[188,196]
            properties: Property[190,194] kind="init"
              key: Identifier[190,191] name="a"
              value: Identifier[193,194] name="s"
      body[1]: ReturnStatement[199,208]
        argument: Identifier[206,207] name="s"
  body[3]: FunctionDeclaration[211,255]
    id: Identifier[220,226] name="passed"
    params: Identifier[227,228] name="s"
    body: BlockStatement[230,255]
      body[0]: ExpressionStatement[233,246]
        expression: AssignmentExpression[233,245] operator="="
          left: Identifier[233,234] name="s"
          right: ObjectExpression[237,245]
            properties: Property[239,243] kind="init"
              key: Identifier[239,240] name="b"
              value: Identifier[242,243] name="s"
      body[1]: ExpressionStatement[248,253]
        expression: CallExpression[248,252]
          callee: Identifier[248,249] name="h"
          arguments: Identifier[250,251] name="s"
  body[4]: FunctionDeclaration[256,308]
    id: Identifier[265,273] name="assigned"
    params: Identifier[274,275] name="s"
    body: BlockStatement[277,308]
      body[0]: ExpressionStatement[280,293]
        expression: AssignmentExpression[280,292] operator="="
          left: Identifier[280,281] name="s"
          right: ObjectExpression[284,292]
            properties: Property[286,290] kind="init"
              key: Identifier[286,287] name="c"
              value: Identifier[289,290] name="s"
      body[1]: ExpressionStatement[295,306]
        expression: AssignmentExpression[295,305] operator="="
          left: MemberExpression[295,301]
            object: Identifier[295,296] name="h"
            property: Identifier[297,301] name="last"
          right: Identifier[304,305] name="s"
  body[5]: FunctionDeclaration[309,356]
    id: Identifier[318,324] name="thrown"
    params: Identifier[325,326] name="s"
    body: BlockStatement[328,356]
      body[0]: ExpressionStatement[331,344]
        expression: AssignmentExpression[331,343] operator="="
          left: Identifier[331,332] name="s"
          right: ObjectExpression[335,343]
            properties: Property[337,341] kind="init"
              key: Identifier[337,338] name="d"
              value: Identifier[340,341] name="s"
      body[1]: ThrowStatement[346,354]
        argument: Identifier[352,353] name="s"
  body[6]: FunctionDeclaration[435,488]
    id: Identifier[444,449] name="opens"
    params: Identifier[450,451] name="s"
    body: BlockStatement[453,488]
      body[0]: ExpressionStatement[456,475]
        expression: AssignmentExpression[456,474] operator="="
          left: Identifier[456,457] name="s"
          right: ObjectExpression[460,474]
            properties[0]: Property[462,466] kind="init"
              key: Identifier[462,463] name="e"
              value: Identifier[465,466] name="s"
            properties[1]: Property[468,472] kind="init"
              key: Identifier[468,469] name="f"
              value: Identifier[471,472] name="h"
      body[1]: ExpressionStatement[477,486]
        expression: CallExpression[477,485]
          callee: MemberExpression[477,480]
            object: Identifier[477,478] name="s"
            property: Identifier[479,480] name="f"
          arguments: MemberExpression[481,484]
            object: Identifier[481,482] name="s"
            property: Identifier[483,484] name="e"
  body[7]: ForStatement[489,631]
    init: VariableDeclaration[494,503] kind="var"
      declarations: VariableDeclarator[498,503]
        id: Identifier[498,499] name="i"
        init: Literal[502,503] value=0 raw="0"
    test: BinaryExpression[505,510] operator="<"
      left: Identifier[505,506] name="i"
      right: Literal[509,510] value=2 raw="2"
    update: UpdateExpression[512,515] operator="++"
      argument: Identifier[512,513] name="i"
    body: BlockStatement[517,631]
      body[0]: ExpressionStatement[520,534]
        expression: CallExpression[520,533]
          callee: Identifier[520,521] name="h"
          arguments: CallExpression[522,532]
            callee: Identifier[522,529] name="wrapped"
            arguments: Identifier[530,531] name="i"
      body[1]: ExpressionStatement[536,546]
        expression: CallExpression[536,545]
          callee: Identifier[536,542] name="passed"
          arguments: Identifier[543,544] name="i"
      body[2]: ExpressionStatement[548,560]
        expression: CallExpression[548,559]
          callee: Identifier[548,556] name="assigned"
          arguments: Identifier[557,558] name="i"
      body[3]: ExpressionStatement[562,572]
        expression: CallExpression[562,571]
          callee: Identifier[562,563] name="h"
          arguments: MemberExpression[564,570]
            object: Identifier[564,565] name="h"
            property: Identifier[566,570] name="last"
      body[4]: TryStatement[574,618]
        block: BlockStatement[578,595]
          body: ExpressionStatement[582,592]
            expression: CallExpression[582,591]
              callee: Identifier[582,588] name="thrown"
              arguments: Identifier[589,590] name="i"
        handler: CatchClause[596,618]
          param: Identifier[603,604] name="e"
          body: BlockStatement[606,618]
            body: ExpressionStatement[610,615]
              expression: CallExpression[610,614]
                callee: Identifier[610,611] name="h"
                arguments: Identifier[612,613] name="e"
      body[5]: ExpressionStatement[620,629]
        expression: CallExpression[620,628]
          callee: Identifier[620,625] name="opens"
          arguments: Identifier[626,627] name="i"
  body[8]: ExpressionStatement[632,656]
    expression: CallExpression[632,655]
      callee: MemberExpression[632,643]
        object: Identifier[632,639] name="console"
        property: Identifier[640,643] name="log"
      arguments: CallExpression[644,654]
        callee: MemberExpression[644,652]
          object: Identifier[644,647] name="log"
          property: Identifier[648,652] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function h(value) {
  log.push(JSON.stringify(value));
  return value;
}
function wrapped(s) {
  s = { a: s };
  return s;
}
function passed(s) {
  s = { b: s };
  h(s);
}
function assigned(s) {
  s = { c: s };
  h.last = s;
}
function thrown(s) {
  s = { d: s };
  throw s;
}
function opens(s) {
  s = { e: s, f: h };
  s.f(s.e);
}
for (var i = 0; i < 2; i++) {
  h(wrapped(i));
  passed(i);
  assigned(i);
  h(h.last);
  try {
    thrown(i);
  } catch (e) {
    h(e);
  }
  opens(i);
}
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function h(value){log.push(JSON.stringify(value));return value}function wrapped(s){s={a:s};return s}function passed(s){s={b:s};h(s)}function assigned(s){s={c:s};h.last=s}function thrown(s){s={d:s};throw s}function opens(s){s={e:s,f:h};s.f(s.e)}for(var i=0;i<2;i++){h(wrapped(i));passed(i);assigned(i);h(h.last);try{thrown(i)}catch(e){h(e)}opens(i)}console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function h(value){return log.push(JSON.stringify(value)),value}function wrapped(s){return{a:s}}function passed(s){s={b:s},h(s)}function assigned(s){s={c:s},h.last=s}function thrown(s){throw{d:s}}function opens(s){(s={e:s,f:h}).f(s.e)}for(var i=0;i<2;i++){h(wrapped(i)),passed(i),assigned(i),h(h.last);try{thrown(i)}catch(e){h(e)}opens(i)}console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function h(value) {
	log.push(JSON.stringify(value));
	return value;
}
// A write of an object its one read takes goes, the object printing there.
function wrapped(s) {
	s = { a: s };
	return s;
}
function passed(s) {
	s = { b: s };
	h(s);
}
function assigned(s) {
	s = { c: s };
	h.last = s;
}
function thrown(s) {
	s = { d: s };
	throw s;
}
// A read opening the statement keeps the write, its parentheses then shared.
function opens(s) {
	s = { e: s, f: h };
	s.f(s.e);
}
for (var i = 0; i < 2; i++) {
	h(wrapped(i));
	passed(i);
	assigned(i);
	h(h.last);
	try {
		thrown(i);
	} catch (e) {
		h(e);
	}
	opens(i);
}
console.log(log.join());

```
