## tokenizes: tokens

```
comment[0,69|2,69|0,2]// comment[70,131|72,131|70,72]// function[132,140] name[141,144] ([144,145] name[145,150] )[150,151] {[152,153] name[155,162] .[162,163] name[163,166] ([166,167] name[167,172] )[172,173] ;[173,174] return[176,182] name[183,188] ;[188,189] }[190,191] function[192,200] name[201,206] ([206,207] name[207,212] )[212,213] {[214,215] switch[217,223] ([224,225] ([225,226] name[226,229] ([229,230] string[230,236|231,235]="lead" )[236,237] ,[237,238] name[239,244] )[244,245] )[245,246] {[247,248] case[251,255] num[256,257] :[257,258] name[262,265] ([265,266] string[266,271|267,270]="one" )[271,272] ;[272,273] }[275,276] }[277,278] function[279,287] name[288,296] ([296,297] name[297,302] )[302,303] {[304,305] var[307,310] name[311,317] ;[317,318] switch[320,326] ([327,328] ([328,329] ([329,330] name[330,336] =[337,338] num[339,340] )[340,341] ,[341,342] name[343,348] )[348,349] )[349,350] {[351,352] case[355,359] name[360,363] ([363,364] string[364,370|365,369]="test" )[370,371] :[371,372] name[376,379] ([379,380] string[380,389|381,388]="matched" )[389,390] ;[390,391] }[393,394] return[396,402] string[403,413|404,412]="assigned" ;[413,414] }[415,416] name[417,422] ([422,423] num[423,424] )[424,425] ;[425,426] name[427,432] ([432,433] num[433,434] )[434,435] ;[435,436] name[437,444] .[444,445] name[445,448] ([448,449] name[449,457] ([457,458] string[458,464|459,463]="test" )[464,465] ,[465,466] name[467,475] ([475,476] string[476,483|477,482]="other" )[483,484] )[484,485] ;[485,486] end=487
```

## parses: tree

```
Program[0,487] sourceType="module"
  body[0]: FunctionDeclaration[132,191]
    id: Identifier[141,144] name="run"
    params: Identifier[145,150] name="label"
    body: BlockStatement[152,191]
      body[0]: ExpressionStatement[155,174]
        expression: CallExpression[155,173]
          callee: MemberExpression[155,166]
            object: Identifier[155,162] name="console"
            property: Identifier[163,166] name="log"
          arguments: Identifier[167,172] name="label"
      body[1]: ReturnStatement[176,189]
        argument: Identifier[183,188] name="label"
  body[1]: FunctionDeclaration[192,278]
    id: Identifier[201,206] name="first"
    params: Identifier[207,212] name="value"
    body: BlockStatement[214,278]
      body: SwitchStatement[217,276]
        discriminant: SequenceExpression[226,244]
          expressions[0]: CallExpression[226,237]
            callee: Identifier[226,229] name="run"
            arguments: Literal[230,236] value="lead" raw="\"lead\""
          expressions[1]: Identifier[239,244] name="value"
        cases: SwitchCase[251,273]
          test: Literal[256,257] value=1 raw="1"
          consequent: ExpressionStatement[262,273]
            expression: CallExpression[262,272]
              callee: Identifier[262,265] name="run"
              arguments: Literal[266,271] value="one" raw="\"one\""
  body[2]: FunctionDeclaration[279,416]
    id: Identifier[288,296] name="assigned"
    params: Identifier[297,302] name="value"
    body: BlockStatement[304,416]
      body[0]: VariableDeclaration[307,318] kind="var"
        declarations: VariableDeclarator[311,317]
          id: Identifier[311,317] name="unused"
      body[1]: SwitchStatement[320,394]
        discriminant: SequenceExpression[329,348]
          expressions[0]: AssignmentExpression[330,340] operator="="
            left: Identifier[330,336] name="unused"
            right: Literal[339,340] value=2 raw="2"
          expressions[1]: Identifier[343,348] name="value"
        cases: SwitchCase[355,391]
          test: CallExpression[360,371]
            callee: Identifier[360,363] name="run"
            arguments: Literal[364,370] value="test" raw="\"test\""
          consequent: ExpressionStatement[376,391]
            expression: CallExpression[376,390]
              callee: Identifier[376,379] name="run"
              arguments: Literal[380,389] value="matched" raw="\"matched\""
      body[2]: ReturnStatement[396,414]
        argument: Literal[403,413] value="assigned" raw="\"assigned\""
  body[3]: ExpressionStatement[417,426]
    expression: CallExpression[417,425]
      callee: Identifier[417,422] name="first"
      arguments: Literal[423,424] value=1 raw="1"
  body[4]: ExpressionStatement[427,436]
    expression: CallExpression[427,435]
      callee: Identifier[427,432] name="first"
      arguments: Literal[433,434] value=2 raw="2"
  body[5]: ExpressionStatement[437,486]
    expression: CallExpression[437,485]
      callee: MemberExpression[437,448]
        object: Identifier[437,444] name="console"
        property: Identifier[445,448] name="log"
      arguments[0]: CallExpression[449,465]
        callee: Identifier[449,457] name="assigned"
        arguments: Literal[458,464] value="test" raw="\"test\""
      arguments[1]: CallExpression[467,484]
        callee: Identifier[467,475] name="assigned"
        arguments: Literal[476,483] value="other" raw="\"other\""
```

## prints {"mode":"beautify"}: code

```
function run(label) {
  console.log(label);
  return label;
}
function first(value) {
  switch (run("lead"), value) {
    case 1:
      run("one");
  }
}
function assigned(value) {
  var unused;
  switch (unused = 2, value) {
    case run("test"):
      run("matched");
  }
  return "assigned";
}
first(1);
first(2);
console.log(assigned("test"), assigned("other"));
```

## prints {"mode":"minify"}: code

```
function run(label){console.log(label);return label}function first(value){switch(run("lead"),value){case 1:run("one")}}function assigned(value){var unused;switch(unused=2,value){case run("test"):run("matched")}return"assigned"}first(1);first(2);console.log(assigned("test"),assigned("other"));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function run(label){return console.log(label),label}function first(value){run("lead"),value===1&&run("one")}function assigned(value){return value===run("test")&&run("matched"),"assigned"}first(1),first(2),console.log(assigned("test"),assigned("other"));
```

## prints {"mode":"minify","compress":{}}: code

```
function run(e){return console.log(e),e}function first(e){run("lead"),e===1&&run("one")}function assigned(e){return e===run("test")&&run("matched"),"assigned"}first(1),first(2),console.log(assigned("test"),assigned("other"));
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
function run(label){return console.log(label),label}function first(value){run("lead"),value===1&&run("one")}function assigned(value){return value===run("test")&&run("matched"),"assigned"}first(1),first(2),console.log(assigned("test"),assigned("other"));
```

## prints {"mode":"copy"}: code

```
// A `switch` of one case on a sequence compares its last item: as an
// `if`, `a,b===t` runs `a` first, the comma binding loosest.
function run(label) {
	console.log(label);
	return label;
}
function first(value) {
	switch ((run("lead"), value)) {
		case 1:
			run("one");
	}
}
function assigned(value) {
	var unused;
	switch (((unused = 2), value)) {
		case run("test"):
			run("matched");
	}
	return "assigned";
}
first(1);
first(2);
console.log(assigned("test"), assigned("other"));

```
