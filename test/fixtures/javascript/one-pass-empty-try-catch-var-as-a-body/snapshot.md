## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] [[11,12] ][12,13] ;[13,14] do[15,17] {[18,19] try[21,24] {[25,26] }[28,29] catch[30,35] ([36,37] name[37,38] )[38,39] {[40,41] var[44,47] name[48,49] ;[49,50] }[52,53] }[54,55] while[56,61] ([62,63] name[63,64] &&[65,67] num[68,69] )[69,70] ;[70,71] while[72,77] ([78,79] num[79,80] )[80,81] {[82,83] try[85,88] {[89,90] }[92,93] catch[94,99] ([100,101] name[101,102] )[102,103] {[104,105] var[108,111] name[112,113] ;[113,114] }[116,117] }[118,119] function[120,128] name[129,132] ([132,133] name[133,134] )[134,135] {[136,137] if[139,141] ([142,143] name[143,144] )[144,145] {[146,147] try[150,153] {[154,155] }[158,159] catch[160,165] ([166,167] name[167,168] )[168,169] {[170,171] var[175,178] name[179,180] ;[180,181] }[184,185] }[187,188] else[189,193] name[194,198] .[198,199] name[199,203] ([203,204] name[204,205] )[205,206] ;[206,207] return[209,215] typeof[216,222] name[223,224] ;[224,225] }[226,227] name[228,232] .[232,233] name[233,237] ([237,238] name[238,239] ,[239,240] name[241,242] ,[242,243] name[244,247] ([247,248] num[248,249] )[249,250] ,[250,251] name[252,255] ([255,256] num[256,257] )[257,258] )[258,259] ;[259,260] name[261,268] .[268,269] name[269,272] ([272,273] name[273,277] )[277,278] ;[278,279] end=280
```

## parses: tree

```
Program[0,280] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[11,13]
  body[1]: DoWhileStatement[15,71]
    body: BlockStatement[18,55]
      body: TryStatement[21,53]
        block: BlockStatement[25,29]
        handler: CatchClause[30,53]
          param: Identifier[37,38] name="e"
          body: BlockStatement[40,53]
            body: VariableDeclaration[44,50] kind="var"
              declarations: VariableDeclarator[48,49]
                id: Identifier[48,49] name="a"
    test: LogicalExpression[63,69] operator="&&"
      left: Identifier[63,64] name="a"
      right: Literal[68,69] value=0 raw="0"
  body[2]: WhileStatement[72,119]
    test: Literal[79,80] value=0 raw="0"
    body: BlockStatement[82,119]
      body: TryStatement[85,117]
        block: BlockStatement[89,93]
        handler: CatchClause[94,117]
          param: Identifier[101,102] name="e"
          body: BlockStatement[104,117]
            body: VariableDeclaration[108,114] kind="var"
              declarations: VariableDeclarator[112,113]
                id: Identifier[112,113] name="b"
  body[3]: FunctionDeclaration[120,227]
    id: Identifier[129,132] name="run"
    params: Identifier[133,134] name="x"
    body: BlockStatement[136,227]
      body[0]: IfStatement[139,207]
        test: Identifier[143,144] name="x"
        consequent: BlockStatement[146,188]
          body: TryStatement[150,185]
            block: BlockStatement[154,159]
            handler: CatchClause[160,185]
              param: Identifier[167,168] name="e"
              body: BlockStatement[170,185]
                body: VariableDeclaration[175,181] kind="var"
                  declarations: VariableDeclarator[179,180]
                    id: Identifier[179,180] name="c"
        alternate: ExpressionStatement[194,207]
          expression: CallExpression[194,206]
            callee: MemberExpression[194,203]
              object: Identifier[194,198] name="seen"
              property: Identifier[199,203] name="push"
            arguments: Identifier[204,205] name="c"
      body[1]: ReturnStatement[209,225]
        argument: UnaryExpression[216,224] prefix operator="typeof"
          argument: Identifier[223,224] name="c"
  body[4]: ExpressionStatement[228,260]
    expression: CallExpression[228,259]
      callee: MemberExpression[228,237]
        object: Identifier[228,232] name="seen"
        property: Identifier[233,237] name="push"
      arguments[0]: Identifier[238,239] name="a"
      arguments[1]: Identifier[241,242] name="b"
      arguments[2]: CallExpression[244,250]
        callee: Identifier[244,247] name="run"
        arguments: Literal[248,249] value=0 raw="0"
      arguments[3]: CallExpression[252,258]
        callee: Identifier[252,255] name="run"
        arguments: Literal[256,257] value=1 raw="1"
  body[5]: ExpressionStatement[261,279]
    expression: CallExpression[261,278]
      callee: MemberExpression[261,272]
        object: Identifier[261,268] name="console"
        property: Identifier[269,272] name="log"
      arguments: Identifier[273,277] name="seen"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
do {
  try {} catch (e) {
    var a;
  }
} while (a && 0);
while (0) {
  try {} catch (e) {
    var b;
  }
}
function run(x) {
  if (x) {
    try {} catch (e) {
      var c;
    }
  } else seen.push(c);
  return typeof c;
}
seen.push(a, b, run(0), run(1));
console.log(seen);
```

## prints {"mode":"minify"}: code

```
var seen=[];do{try{}catch(e){var a}}while(a&&0);while(0){try{}catch(e){var b}}function run(x){if(x){try{}catch(e){var c}}else seen.push(c);return typeof c}seen.push(a,b,run(0),run(1));console.log(seen);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var seen=[],b;do{var a}while(a&&0);function run(x){if(x)var c;else seen.push(c);return typeof c}seen.push(a,b,run(0),run(1)),console.log(seen);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var seen=[],b;do{var a}while(a&&0);function run(e){if(e)var r;else seen.push(r);return typeof r}seen.push(a,b,run(0),run(1)),console.log(seen);
```

## prints {"mode":"copy"}: code

```
var seen = [];
do {
	try {
	} catch (e) {
		var a;
	}
} while (a && 0);
while (0) {
	try {
	} catch (e) {
		var b;
	}
}
function run(x) {
	if (x) {
		try {
		} catch (e) {
			var c;
		}
	} else seen.push(c);
	return typeof c;
}
seen.push(a, b, run(0), run(1));
console.log(seen);

```
