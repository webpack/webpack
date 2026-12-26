## tokenizes: tokens

```
comment[0,78|2,78|0,2]// comment[79,147|81,147|79,81]// function[148,156] name[157,164] ([164,165] name[165,168] )[168,169] {[170,171] try[173,176] {[177,178] return[181,187] name[188,191] ([191,192] )[192,193] ;[193,194] }[196,197] catch[198,203] ([204,205] name[205,210] )[210,211] {[212,213] return[216,222] name[223,228] .[228,229] name[229,233] ;[233,234] }[236,237] }[238,239] ([240,241] function[241,249] ([250,251] )[251,252] {[253,254] name[256,259] ([259,260] name[260,267] ([267,268] name[268,272] )[272,273] )[273,274] ;[274,275] const[277,282] name[283,287] =[288,289] {[290,291] name[292,297] :[297,298] string[299,310|300,309]="handed on" }[311,312] ;[312,313] function[315,323] name[324,328] ([328,329] )[329,330] {[331,332] return[333,339] name[340,344] .[344,345] name[345,350] ;[350,351] }[352,353] name[355,358] ([358,359] name[359,363] ([363,364] )[364,365] )[365,366] ;[366,367] }[368,369] )[369,370] ([370,371] )[371,372] ;[372,373] ([374,375] function[375,383] ([384,385] )[385,386] {[387,388] try[390,393] {[394,395] name[398,401] ([401,402] name[402,406] ([406,407] )[407,408] )[408,409] ;[409,410] }[412,413] catch[414,419] ([420,421] name[421,426] )[426,427] {[428,429] name[432,435] ([435,436] name[436,441] .[441,442] name[442,446] )[446,447] ;[447,448] }[450,451] const[453,458] name[459,463] =[464,465] {[466,467] name[468,473] :[473,474] string[475,483|476,482]="called" }[484,485] ;[485,486] function[488,496] name[497,501] ([501,502] )[502,503] {[504,505] return[506,512] name[513,517] .[517,518] name[518,523] ;[523,524] }[525,526] name[528,531] ([531,532] name[532,536] ([536,537] )[537,538] )[538,539] ;[539,540] }[541,542] )[542,543] ([543,544] )[544,545] ;[545,546] ([547,548] function[548,556] ([557,558] )[558,559] {[560,561] const[563,568] name[569,573] =[574,575] {[576,577] name[578,583] :[583,584] string[585,597|586,596]="set before" }[598,599] ;[599,600] function[602,610] name[611,615] ([615,616] )[616,617] {[618,619] return[620,626] name[627,631] .[631,632] name[632,637] ;[637,638] }[639,640] name[642,645] ([645,646] name[646,653] ([653,654] name[654,658] )[658,659] ,[659,660] name[661,665] ([665,666] )[666,667] )[667,668] ;[668,669] }[670,671] )[671,672] ([672,673] )[673,674] ;[674,675] end=676
```

## parses: tree

```
Program[0,676] sourceType="module"
  body[0]: FunctionDeclaration[148,239]
    id: Identifier[157,164] name="attempt"
    params: Identifier[165,168] name="run"
    body: BlockStatement[170,239]
      body: TryStatement[173,237]
        block: BlockStatement[177,197]
          body: ReturnStatement[181,194]
            argument: CallExpression[188,193]
              callee: Identifier[188,191] name="run"
        handler: CatchClause[198,237]
          param: Identifier[205,210] name="error"
          body: BlockStatement[212,237]
            body: ReturnStatement[216,234]
              argument: MemberExpression[223,233]
                object: Identifier[223,228] name="error"
                property: Identifier[229,233] name="name"
  body[1]: ExpressionStatement[240,373]
    expression: CallExpression[240,372]
      callee: FunctionExpression[241,369]
        body: BlockStatement[253,369]
          body[0]: ExpressionStatement[256,275]
            expression: CallExpression[256,274]
              callee: Identifier[256,259] name="say"
              arguments: CallExpression[260,273]
                callee: Identifier[260,267] name="attempt"
                arguments: Identifier[268,272] name="read"
          body[1]: VariableDeclaration[277,313] kind="const"
            declarations: VariableDeclarator[283,312]
              id: Identifier[283,287] name="held"
              init: ObjectExpression[290,312]
                properties: Property[292,310] kind="init"
                  key: Identifier[292,297] name="value"
                  value: Literal[299,310] value="handed on" raw="\"handed on\""
          body[2]: FunctionDeclaration[315,353]
            id: Identifier[324,328] name="read"
            body: BlockStatement[331,353]
              body: ReturnStatement[333,351]
                argument: MemberExpression[340,350]
                  object: Identifier[340,344] name="held"
                  property: Identifier[345,350] name="value"
          body[3]: ExpressionStatement[355,367]
            expression: CallExpression[355,366]
              callee: Identifier[355,358] name="say"
              arguments: CallExpression[359,365]
                callee: Identifier[359,363] name="read"
  body[2]: ExpressionStatement[374,546]
    expression: CallExpression[374,545]
      callee: FunctionExpression[375,542]
        body: BlockStatement[387,542]
          body[0]: TryStatement[390,451]
            block: BlockStatement[394,413]
              body: ExpressionStatement[398,410]
                expression: CallExpression[398,409]
                  callee: Identifier[398,401] name="say"
                  arguments: CallExpression[402,408]
                    callee: Identifier[402,406] name="read"
            handler: CatchClause[414,451]
              param: Identifier[421,426] name="error"
              body: BlockStatement[428,451]
                body: ExpressionStatement[432,448]
                  expression: CallExpression[432,447]
                    callee: Identifier[432,435] name="say"
                    arguments: MemberExpression[436,446]
                      object: Identifier[436,441] name="error"
                      property: Identifier[442,446] name="name"
          body[1]: VariableDeclaration[453,486] kind="const"
            declarations: VariableDeclarator[459,485]
              id: Identifier[459,463] name="held"
              init: ObjectExpression[466,485]
                properties: Property[468,483] kind="init"
                  key: Identifier[468,473] name="value"
                  value: Literal[475,483] value="called" raw="\"called\""
          body[2]: FunctionDeclaration[488,526]
            id: Identifier[497,501] name="read"
            body: BlockStatement[504,526]
              body: ReturnStatement[506,524]
                argument: MemberExpression[513,523]
                  object: Identifier[513,517] name="held"
                  property: Identifier[518,523] name="value"
          body[3]: ExpressionStatement[528,540]
            expression: CallExpression[528,539]
              callee: Identifier[528,531] name="say"
              arguments: CallExpression[532,538]
                callee: Identifier[532,536] name="read"
  body[3]: ExpressionStatement[547,675]
    expression: CallExpression[547,674]
      callee: FunctionExpression[548,671]
        body: BlockStatement[560,671]
          body[0]: VariableDeclaration[563,600] kind="const"
            declarations: VariableDeclarator[569,599]
              id: Identifier[569,573] name="held"
              init: ObjectExpression[576,599]
                properties: Property[578,597] kind="init"
                  key: Identifier[578,583] name="value"
                  value: Literal[585,597] value="set before" raw="\"set before\""
          body[1]: FunctionDeclaration[602,640]
            id: Identifier[611,615] name="read"
            body: BlockStatement[618,640]
              body: ReturnStatement[620,638]
                argument: MemberExpression[627,637]
                  object: Identifier[627,631] name="held"
                  property: Identifier[632,637] name="value"
          body[2]: ExpressionStatement[642,669]
            expression: CallExpression[642,668]
              callee: Identifier[642,645] name="say"
              arguments[0]: CallExpression[646,659]
                callee: Identifier[646,653] name="attempt"
                arguments: Identifier[654,658] name="read"
              arguments[1]: CallExpression[661,667]
                callee: Identifier[661,665] name="read"
```

## prints {"mode":"beautify"}: code

```
function attempt(run) {
  try {
    return run();
  } catch (error) {
    return error.name;
  }
}
(
  function () {
    say(attempt(read));
    const held = { value: "handed on" };
    function read() {
      return held.value;
    }
    say(read());
  }
)();
(
  function () {
    try {
      say(read());
    } catch (error) {
      say(error.name);
    }
    const held = { value: "called" };
    function read() {
      return held.value;
    }
    say(read());
  }
)();
(
  function () {
    const held = { value: "set before" };
    function read() {
      return held.value;
    }
    say(attempt(read), read());
  }
)();
```

## prints {"mode":"minify"}: code

```
function attempt(run){try{return run()}catch(error){return error.name}}(function(){say(attempt(read));const held={value:"handed on"};function read(){return held.value}say(read())})();(function(){try{say(read())}catch(error){say(error.name)}const held={value:"called"};function read(){return held.value}say(read())})();(function(){const held={value:"set before"};function read(){return held.value}say(attempt(read),read())})();
```

## prints {"mode":"minify","sourceType":"script","compress":{"unsafe":true},"mangle":false}: code

```
function attempt(run){try{return run()}catch(error){return error.name}}!function(){say(attempt(read));let held="handed on";function read(){return held}say(read())}(),function(){try{say(read())}catch(error){say(error.name)}let held="called";function read(){return held}say(read())}(),function(){function read(){return"set before"}say(attempt(read),read())}();
```

## prints {"mode":"minify","sourceType":"script","compress":{"unsafe":true,"passes":2,"ecma":2020},"ecma":2020,"mangle":{"toplevel":true},"toplevel":true}: code

```
function n(n){try{return n()}catch(n){return n.name}}!function(){say(n(a));let t=`handed on`;function a(){return t}say(a())}(),function(){try{say(t())}catch(n){say(n.name)}let n=`called`;function t(){return n}say(t())}();function t(){return`set before`}say(n(t),t());
```

## prints {"mode":"copy"}: code

```
// A function declaration called before a `const` it reads still throws there:
// `unsafe` takes one to run later only where no such call names it.
function attempt(run) {
	try {
		return run();
	} catch (error) {
		return error.name;
	}
}
(function () {
	say(attempt(read));
	const held = { value: "handed on" };
	function read() { return held.value; }
	say(read());
})();
(function () {
	try {
		say(read());
	} catch (error) {
		say(error.name);
	}
	const held = { value: "called" };
	function read() { return held.value; }
	say(read());
})();
(function () {
	const held = { value: "set before" };
	function read() { return held.value; }
	say(attempt(read), read());
})();

```
