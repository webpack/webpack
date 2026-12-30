## tokenizes: tokens

```
comment[0,73|2,73|0,2]// comment[74,122|76,122|74,76]// var[123,126] name[127,128] =[129,130] num[131,132] ,[132,133] name[135,136] =[137,138] num[139,140] ;[140,141] switch[142,148] ([149,150] name[150,151] )[151,152] {[153,154] case[156,160] name[161,162] :[162,163] var[166,169] name[170,171] ;[171,172] break[175,180] ;[180,181] case[183,187] name[188,189] :[189,190] break[193,198] ;[198,199] }[200,201] name[202,209] .[209,210] name[210,213] ([213,214] name[214,215] ,[215,216] name[217,218] )[218,219] ;[219,220] function[221,229] name[230,235] ([235,236] name[236,237] )[237,238] {[239,240] var[242,245] name[246,247] =[248,249] name[250,251] ;[251,252] name[254,257] ([257,258] )[258,259] ;[259,260] switch[262,268] ([269,270] name[270,271] )[271,272] {[273,274] case[277,281] num[282,283] :[283,284] var[288,291] name[292,293] ;[293,294] }[296,297] return[299,305] name[306,307] ;[307,308] }[309,310] function[311,319] name[320,323] ([323,324] )[324,325] {[326,327] name[329,336] .[336,337] name[337,340] ([340,341] string[341,346|342,345]="log" )[346,347] ;[347,348] }[349,350] name[351,358] .[358,359] name[359,362] ([362,363] name[363,368] ([368,369] num[369,370] )[370,371] ,[371,372] name[373,378] ([378,379] num[379,380] )[380,381] )[381,382] ;[382,383] end=384
```

## parses: tree

```
Program[0,384] sourceType="module"
  body[0]: VariableDeclaration[123,141] kind="var"
    declarations[0]: VariableDeclarator[127,132]
      id: Identifier[127,128] name="a"
      init: Literal[131,132] value=1 raw="1"
    declarations[1]: VariableDeclarator[135,140]
      id: Identifier[135,136] name="b"
      init: Literal[139,140] value=2 raw="2"
  body[1]: SwitchStatement[142,201]
    discriminant: Identifier[150,151] name="a"
    cases[0]: SwitchCase[156,181]
      test: Identifier[161,162] name="a"
      consequent[0]: VariableDeclaration[166,172] kind="var"
        declarations: VariableDeclarator[170,171]
          id: Identifier[170,171] name="b"
      consequent[1]: BreakStatement[175,181]
    cases[1]: SwitchCase[183,199]
      test: Identifier[188,189] name="b"
      consequent: BreakStatement[193,199]
  body[2]: ExpressionStatement[202,220]
    expression: CallExpression[202,219]
      callee: MemberExpression[202,213]
        object: Identifier[202,209] name="console"
        property: Identifier[210,213] name="log"
      arguments[0]: Identifier[214,215] name="a"
      arguments[1]: Identifier[217,218] name="b"
  body[3]: FunctionDeclaration[221,310]
    id: Identifier[230,235] name="inner"
    params: Identifier[236,237] name="x"
    body: BlockStatement[239,310]
      body[0]: VariableDeclaration[242,252] kind="var"
        declarations: VariableDeclarator[246,251]
          id: Identifier[246,247] name="y"
          init: Identifier[250,251] name="x"
      body[1]: ExpressionStatement[254,260]
        expression: CallExpression[254,259]
          callee: Identifier[254,257] name="log"
      body[2]: SwitchStatement[262,297]
        discriminant: Identifier[270,271] name="x"
        cases: SwitchCase[277,294]
          test: Literal[282,283] value=1 raw="1"
          consequent: VariableDeclaration[288,294] kind="var"
            declarations: VariableDeclarator[292,293]
              id: Identifier[292,293] name="y"
      body[3]: ReturnStatement[299,308]
        argument: Identifier[306,307] name="y"
  body[4]: FunctionDeclaration[311,350]
    id: Identifier[320,323] name="log"
    body: BlockStatement[326,350]
      body: ExpressionStatement[329,348]
        expression: CallExpression[329,347]
          callee: MemberExpression[329,340]
            object: Identifier[329,336] name="console"
            property: Identifier[337,340] name="log"
          arguments: Literal[341,346] value="log" raw="\"log\""
  body[5]: ExpressionStatement[351,383]
    expression: CallExpression[351,382]
      callee: MemberExpression[351,362]
        object: Identifier[351,358] name="console"
        property: Identifier[359,362] name="log"
      arguments[0]: CallExpression[363,371]
        callee: Identifier[363,368] name="inner"
        arguments: Literal[369,370] value=1 raw="1"
      arguments[1]: CallExpression[373,381]
        callee: Identifier[373,378] name="inner"
        arguments: Literal[379,380] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
var a = 1, b = 2;
switch (a) {
  case a:
    var b;
    break;
  case b:
    break;
}
console.log(a, b);
function inner(x) {
  var y = x;
  log();
  switch (x) {
    case 1:
      var y;
  }
  return y;
}
function log() {
  console.log("log");
}
console.log(inner(1), inner(2));
```

## prints {"mode":"minify"}: code

```
var a=1,b=2;switch(a){case a:var b;break;case b:break}console.log(a,b);function inner(x){var y=x;log();switch(x){case 1:var y}return y}function log(){console.log("log")}console.log(inner(1),inner(2));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function inner(x){var y=x;return console.log("log"),y}console.log(1,2),console.log(inner(1),inner(2));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a=1,b=2;console.log(a,b);function inner(x){var y=x;return log(),y}function log(){console.log("log")}console.log(inner(1),inner(2));
```

## prints {"mode":"copy"}: code

```
// A `switch` testing what runs nothing, whose cases only declare again a
// `var` declared before, runs nothing and goes.
var a = 1,
	b = 2;
switch (a) {
	case a:
		var b;
		break;
	case b:
		break;
}
console.log(a, b);
function inner(x) {
	var y = x;
	log();
	switch (x) {
		case 1:
			var y;
	}
	return y;
}
function log() {
	console.log("log");
}
console.log(inner(1), inner(2));

```
