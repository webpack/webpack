## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] [[12,13] ][13,14] ;[14,15] const[16,21] name[22,26] =[27,28] num[29,30] ;[30,31] try[32,35] {[36,37] ([39,40] ([40,41] )[41,42] =>[43,45] {[46,47] var[50,53] name[54,59] ;[59,60] throw[63,68] string[69,77|70,76]="thrown" ;[77,78] return[81,87] ([88,89] name[89,94] _=[95,97] name[98,102] )[102,103] ;[103,104] }[106,107] )[107,108] ([108,109] )[109,110] ;[110,111] }[112,113] catch[114,119] ([120,121] name[121,126] )[126,127] {[128,129] name[131,134] .[134,135] name[135,139] ([139,140] name[140,145] )[145,146] ;[146,147] }[148,149] function[150,158] name[159,165] ([165,166] name[166,171] )[171,172] {[173,174] ([176,177] ([177,178] )[178,179] =>[180,182] {[183,184] if[187,189] ([190,191] name[191,196] )[196,197] throw[198,203] string[204,212|205,211]="inside" ;[212,213] return[216,222] name[223,226] .[226,227] name[227,231] ([231,232] string[232,242|233,241]="returned" )[242,243] ;[243,244] }[246,247] )[247,248] ([248,249] )[249,250] ;[250,251] }[252,253] name[254,260] ([260,261] num[261,262] )[262,263] ;[263,264] try[265,268] {[269,270] name[272,278] ([278,279] num[279,280] )[280,281] ;[281,282] }[283,284] catch[285,290] ([291,292] name[292,297] )[297,298] {[299,300] name[302,305] .[305,306] name[306,310] ([310,311] name[311,316] )[316,317] ;[317,318] }[319,320] name[321,328] .[328,329] name[329,332] ([332,333] name[333,336] .[336,337] name[337,341] ([341,342] )[342,343] )[343,344] ;[344,345] end=346
```

## parses: tree

```
Program[0,346] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="log"
      init: ArrayExpression[12,14]
  body[1]: VariableDeclaration[16,31] kind="const"
    declarations: VariableDeclarator[22,30]
      id: Identifier[22,26] name="step"
      init: Literal[29,30] value=2 raw="2"
  body[2]: TryStatement[32,149]
    block: BlockStatement[36,113]
      body: ExpressionStatement[39,111]
        expression: CallExpression[39,110]
          callee: ArrowFunctionExpression[40,107]
            body: BlockStatement[46,107]
              body[0]: VariableDeclaration[50,60] kind="var"
                declarations: VariableDeclarator[54,59]
                  id: Identifier[54,59] name="value"
              body[1]: ThrowStatement[63,78]
                argument: Literal[69,77] value="thrown" raw="\"thrown\""
              body[2]: ReturnStatement[81,104]
                argument: AssignmentExpression[89,102] operator="-="
                  left: Identifier[89,94] name="value"
                  right: Identifier[98,102] name="step"
    handler: CatchClause[114,149]
      param: Identifier[121,126] name="error"
      body: BlockStatement[128,149]
        body: ExpressionStatement[131,147]
          expression: CallExpression[131,146]
            callee: MemberExpression[131,139]
              object: Identifier[131,134] name="log"
              property: Identifier[135,139] name="push"
            arguments: Identifier[140,145] name="error"
  body[3]: FunctionDeclaration[150,253]
    id: Identifier[159,165] name="inside"
    params: Identifier[166,171] name="value"
    body: BlockStatement[173,253]
      body: ExpressionStatement[176,251]
        expression: CallExpression[176,250]
          callee: ArrowFunctionExpression[177,247]
            body: BlockStatement[183,247]
              body[0]: IfStatement[187,213]
                test: Identifier[191,196] name="value"
                consequent: ThrowStatement[198,213]
                  argument: Literal[204,212] value="inside" raw="\"inside\""
              body[1]: ReturnStatement[216,244]
                argument: CallExpression[223,243]
                  callee: MemberExpression[223,231]
                    object: Identifier[223,226] name="log"
                    property: Identifier[227,231] name="push"
                  arguments: Literal[232,242] value="returned" raw="\"returned\""
  body[4]: ExpressionStatement[254,264]
    expression: CallExpression[254,263]
      callee: Identifier[254,260] name="inside"
      arguments: Literal[261,262] value=0 raw="0"
  body[5]: TryStatement[265,320]
    block: BlockStatement[269,284]
      body: ExpressionStatement[272,282]
        expression: CallExpression[272,281]
          callee: Identifier[272,278] name="inside"
          arguments: Literal[279,280] value=1 raw="1"
    handler: CatchClause[285,320]
      param: Identifier[292,297] name="error"
      body: BlockStatement[299,320]
        body: ExpressionStatement[302,318]
          expression: CallExpression[302,317]
            callee: MemberExpression[302,310]
              object: Identifier[302,305] name="log"
              property: Identifier[306,310] name="push"
            arguments: Identifier[311,316] name="error"
  body[6]: ExpressionStatement[321,345]
    expression: CallExpression[321,344]
      callee: MemberExpression[321,332]
        object: Identifier[321,328] name="console"
        property: Identifier[329,332] name="log"
      arguments: CallExpression[333,343]
        callee: MemberExpression[333,341]
          object: Identifier[333,336] name="log"
          property: Identifier[337,341] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const step = 2;
try {
  (
    () => {
      var value;
      throw "thrown";
      return value -= step;
    }
  )();
} catch (error) {
  log.push(error);
}
function inside(value) {
  (
    () => {
      if (value) throw "inside";
      return log.push("returned");
    }
  )();
}
inside(0);
try {
  inside(1);
} catch (error) {
  log.push(error);
}
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];const step=2;try{(()=>{var value;throw"thrown";return value-=step})()}catch(error){log.push(error)}function inside(value){(()=>{if(value)throw"inside";return log.push("returned")})()}inside(0);try{inside(1)}catch(error){log.push(error)}console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[],step=2;try{throw"thrown"}catch(error){log.push(error)}function inside(value){if(value)throw"inside";log.push("returned")}inside(0);try{inside(1)}catch(error){log.push(error)}console.log(log.join());
```

## prints {"mode":"copy"}: code

```
const log = [];
const step = 2;
try {
	(() => {
		var value;
		throw "thrown";
		return (value -= step);
	})();
} catch (error) {
	log.push(error);
}
function inside(value) {
	(() => {
		if (value) throw "inside";
		return log.push("returned");
	})();
}
inside(0);
try {
	inside(1);
} catch (error) {
	log.push(error);
}
console.log(log.join());

```
