## tokenizes: tokens

```
name[0,10] .[10,11] name[11,17] =[18,19] string[20,28|21,27]="shared" ;[28,29] var[30,33] name[34,37] =[38,39] [[40,41] ][41,42] ;[42,43] function[44,52] name[53,57] ([57,58] name[58,63] )[63,64] {[65,66] name[68,71] .[71,72] name[72,76] ([76,77] name[77,82] )[82,83] ;[83,84] return[86,92] name[93,98] ;[98,99] }[100,101] function[102,110] name[111,119] ([119,120] name[120,125] )[125,126] {[127,128] var[130,133] name[134,140] =[141,142] name[143,147] ([147,148] string[148,156|149,155]="unread" )[156,157] ;[157,158] name[160,163] ([163,164] num[164,165] )[165,166] ;[166,167] return[169,175] name[176,181] ;[181,182] function[184,192] name[193,196] ([196,197] name[197,202] )[202,203] {[204,205] name[208,213] =[214,215] name[216,222] ;[222,223] }[225,226] }[227,228] function[229,237] name[238,244] ([244,245] name[245,250] )[250,251] {[252,253] var[255,258] name[259,265] =[266,267] name[268,272] ([272,273] string[273,280|274,279]="first" )[280,281] ,[281,282] name[285,290] =[291,292] name[293,297] ([297,298] string[298,306|299,305]="second" )[306,307] ;[307,308] name[310,313] ([313,314] num[314,315] )[315,316] ;[316,317] name[319,323] ([323,324] name[324,329] )[329,330] ;[330,331] function[333,341] name[342,345] ([345,346] name[346,351] )[351,352] {[353,354] name[357,362] =[363,364] name[365,371] ;[371,372] }[374,375] }[376,377] name[378,384] ([384,385] string[385,393|386,392]="logged" )[393,394] ;[394,395] name[396,403] .[403,404] name[404,407] ([407,408] name[408,416] ([416,417] string[417,427|418,426]="returned" )[427,428] ,[428,429] name[430,433] .[433,434] name[434,438] ([438,439] )[439,440] )[440,441] ;[441,442] end=443
```

## parses: tree

```
Program[0,443] sourceType="module"
  body[0]: ExpressionStatement[0,29]
    expression: AssignmentExpression[0,28] operator="="
      left: MemberExpression[0,17]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,17] name="shared"
      right: Literal[20,28] value="shared" raw="\"shared\""
  body[1]: VariableDeclaration[30,43] kind="var"
    declarations: VariableDeclarator[34,42]
      id: Identifier[34,37] name="log"
      init: ArrayExpression[40,42]
  body[2]: FunctionDeclaration[44,101]
    id: Identifier[53,57] name="note"
    params: Identifier[58,63] name="value"
    body: BlockStatement[65,101]
      body[0]: ExpressionStatement[68,84]
        expression: CallExpression[68,83]
          callee: MemberExpression[68,76]
            object: Identifier[68,71] name="log"
            property: Identifier[72,76] name="push"
          arguments: Identifier[77,82] name="value"
      body[1]: ReturnStatement[86,99]
        argument: Identifier[93,98] name="value"
  body[3]: FunctionDeclaration[102,228]
    id: Identifier[111,119] name="returned"
    params: Identifier[120,125] name="value"
    body: BlockStatement[127,228]
      body[0]: VariableDeclaration[130,158] kind="var"
        declarations: VariableDeclarator[134,157]
          id: Identifier[134,140] name="unread"
          init: CallExpression[143,157]
            callee: Identifier[143,147] name="note"
            arguments: Literal[148,156] value="unread" raw="\"unread\""
      body[1]: ExpressionStatement[160,167]
        expression: CallExpression[160,166]
          callee: Identifier[160,163] name="run"
          arguments: Literal[164,165] value=1 raw="1"
      body[2]: ReturnStatement[169,182]
        argument: Identifier[176,181] name="value"
      body[3]: FunctionDeclaration[184,226]
        id: Identifier[193,196] name="run"
        params: Identifier[197,202] name="count"
        body: BlockStatement[204,226]
          body: ExpressionStatement[208,223]
            expression: AssignmentExpression[208,222] operator="="
              left: Identifier[208,213] name="count"
              right: Identifier[216,222] name="shared"
  body[4]: FunctionDeclaration[229,377]
    id: Identifier[238,244] name="logged"
    params: Identifier[245,250] name="value"
    body: BlockStatement[252,377]
      body[0]: VariableDeclaration[255,308] kind="var"
        declarations[0]: VariableDeclarator[259,281]
          id: Identifier[259,265] name="unread"
          init: CallExpression[268,281]
            callee: Identifier[268,272] name="note"
            arguments: Literal[273,280] value="first" raw="\"first\""
        declarations[1]: VariableDeclarator[285,307]
          id: Identifier[285,290] name="other"
          init: CallExpression[293,307]
            callee: Identifier[293,297] name="note"
            arguments: Literal[298,306] value="second" raw="\"second\""
      body[1]: ExpressionStatement[310,317]
        expression: CallExpression[310,316]
          callee: Identifier[310,313] name="run"
          arguments: Literal[314,315] value=1 raw="1"
      body[2]: ExpressionStatement[319,331]
        expression: CallExpression[319,330]
          callee: Identifier[319,323] name="note"
          arguments: Identifier[324,329] name="value"
      body[3]: FunctionDeclaration[333,375]
        id: Identifier[342,345] name="run"
        params: Identifier[346,351] name="count"
        body: BlockStatement[353,375]
          body: ExpressionStatement[357,372]
            expression: AssignmentExpression[357,371] operator="="
              left: Identifier[357,362] name="count"
              right: Identifier[365,371] name="shared"
  body[5]: ExpressionStatement[378,395]
    expression: CallExpression[378,394]
      callee: Identifier[378,384] name="logged"
      arguments: Literal[385,393] value="logged" raw="\"logged\""
  body[6]: ExpressionStatement[396,442]
    expression: CallExpression[396,441]
      callee: MemberExpression[396,407]
        object: Identifier[396,403] name="console"
        property: Identifier[404,407] name="log"
      arguments[0]: CallExpression[408,428]
        callee: Identifier[408,416] name="returned"
        arguments: Literal[417,427] value="returned" raw="\"returned\""
      arguments[1]: CallExpression[430,440]
        callee: MemberExpression[430,438]
          object: Identifier[430,433] name="log"
          property: Identifier[434,438] name="join"
```

## prints {"mode":"beautify"}: code

```
globalThis.shared = "shared";
var log = [];
function note(value) {
  log.push(value);
  return value;
}
function returned(value) {
  var unread = note("unread");
  run(1);
  return value;
  function run(count) {
    count = shared;
  }
}
function logged(value) {
  var unread = note("first"), other = note("second");
  run(1);
  note(value);
  function run(count) {
    count = shared;
  }
}
logged("logged");
console.log(returned("returned"), log.join());
```

## prints {"mode":"minify"}: code

```
globalThis.shared="shared";var log=[];function note(value){log.push(value);return value}function returned(value){var unread=note("unread");run(1);return value;function run(count){count=shared}}function logged(value){var unread=note("first"),other=note("second");run(1);note(value);function run(count){count=shared}}logged("logged");console.log(returned("returned"),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
globalThis.shared="shared";var log=[];function note(n){return log.push(n),n}function returned(n){return note("unread"),shared,n}function logged(n){note("first"),note("second"),shared,note(n)}logged("logged"),console.log(returned("returned"),log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
globalThis.shared="shared";var log=[];function note(value){return log.push(value),value}!function(){var count1;note("first"),note("second"),count1=1,shared,note("logged")}(),console.log(function(){var count1;note("unread"),count1=1,shared;return"returned"}(),log.join());
```

## prints {"mode":"copy"}: code

```
globalThis.shared = "shared";
var log = [];
function note(value) {
	log.push(value);
	return value;
}
function returned(value) {
	var unread = note("unread");
	run(1);
	return value;
	function run(count) {
		count = shared;
	}
}
function logged(value) {
	var unread = note("first"),
		other = note("second");
	run(1);
	note(value);
	function run(count) {
		count = shared;
	}
}
logged("logged");
console.log(returned("returned"), log.join());

```
