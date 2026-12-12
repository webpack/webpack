## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,19] )[19,20] {[21,22] try[24,27] {[28,29] return[32,38] name[39,42] ([42,43] )[43,44] ;[44,45] }[47,48] catch[49,54] ([55,56] name[56,61] )[61,62] {[63,64] const[67,72] name[73,81] =[82,83] ([84,85] )[85,86] =>[87,89] {[90,91] name[95,98] name[99,103] ;[103,104] return[108,114] ([115,116] name[116,120] =[121,122] `[123,124] template[124,132] ${[132,134] name[134,139] .[139,140] name[140,147] }[147,148] template[148,148] `[148,149] )[149,150] ;[150,151] }[154,155] ;[155,156] return[159,165] name[166,174] ([174,175] )[175,176] ;[176,177] }[179,180] finally[181,188] {[189,190] }[192,193] }[194,195] function[196,204] name[205,210] ([210,211] )[211,212] {[213,214] try[216,219] {[220,221] throw[224,229] new[230,233] name[234,239] ([239,240] string[240,247|241,246]="early" )[247,248] ;[248,249] }[251,252] catch[253,258] ([259,260] name[260,265] )[265,266] {[267,268] try[271,274] {[275,276] name[280,286] ([286,287] )[287,288] ;[288,289] }[292,293] catch[294,299] ([300,301] name[301,306] )[306,307] {[308,309] name[313,320] .[320,321] name[321,324] ([324,325] name[325,330] .[330,331] name[331,335] )[335,336] ;[336,337] }[340,341] const[344,349] name[350,356] =[357,358] ([359,360] )[360,361] =>[362,364] name[365,372] .[372,373] name[373,376] ([376,377] name[377,382] .[382,383] name[383,390] )[390,391] ;[391,392] }[394,395] }[396,397] name[398,405] .[405,406] name[406,409] ([409,410] name[410,416] ([416,417] ([417,418] )[418,419] =>[420,422] num[423,424] )[424,425] )[425,426] ;[426,427] name[428,435] .[435,436] name[436,439] ([439,440] name[442,448] ([448,449] ([449,450] )[450,451] =>[452,454] {[455,456] throw[459,464] new[465,468] name[469,474] ([474,475] string[475,481|476,480]="boom" )[481,482] ;[482,483] }[485,486] )[486,487] )[488,489] ;[489,490] name[491,496] ([496,497] )[497,498] ;[498,499] end=500
```

## parses: tree

```
Program[0,500] sourceType="module"
  body[0]: FunctionDeclaration[0,195]
    id: Identifier[9,15] name="settle"
    params: Identifier[16,19] name="run"
    body: BlockStatement[21,195]
      body: TryStatement[24,193]
        block: BlockStatement[28,48]
          body: ReturnStatement[32,45]
            argument: CallExpression[39,44]
              callee: Identifier[39,42] name="run"
        handler: CatchClause[49,180]
          param: Identifier[56,61] name="error"
          body: BlockStatement[63,180]
            body[0]: VariableDeclaration[67,156] kind="const"
              declarations: VariableDeclarator[73,155]
                id: Identifier[73,81] name="describe"
                init: ArrowFunctionExpression[84,155]
                  body: BlockStatement[90,155]
                    body[0]: VariableDeclaration[95,104] kind="let"
                      declarations: VariableDeclarator[99,103]
                        id: Identifier[99,103] name="text"
                    body[1]: ReturnStatement[108,151]
                      argument: AssignmentExpression[116,149] operator="="
                        left: Identifier[116,120] name="text"
                        right: TemplateLiteral[123,149]
                          quasis[0]: TemplateElement[124,132] value={"raw":"failed: ","cooked":"failed: "}
                          quasis[1]: TemplateElement[148,148] value={"raw":"","cooked":""} tail
                          expressions: MemberExpression[134,147]
                            object: Identifier[134,139] name="error"
                            property: Identifier[140,147] name="message"
            body[1]: ReturnStatement[159,177]
              argument: CallExpression[166,176]
                callee: Identifier[166,174] name="describe"
        finalizer: BlockStatement[189,193]
  body[1]: FunctionDeclaration[196,397]
    id: Identifier[205,210] name="early"
    body: BlockStatement[213,397]
      body: TryStatement[216,395]
        block: BlockStatement[220,252]
          body: ThrowStatement[224,249]
            argument: NewExpression[230,248]
              callee: Identifier[234,239] name="Error"
              arguments: Literal[240,247] value="early" raw="\"early\""
        handler: CatchClause[253,395]
          param: Identifier[260,265] name="error"
          body: BlockStatement[267,395]
            body[0]: TryStatement[271,341]
              block: BlockStatement[275,293]
                body: ExpressionStatement[280,289]
                  expression: CallExpression[280,288]
                    callee: Identifier[280,286] name="report"
              handler: CatchClause[294,341]
                param: Identifier[301,306] name="inner"
                body: BlockStatement[308,341]
                  body: ExpressionStatement[313,337]
                    expression: CallExpression[313,336]
                      callee: MemberExpression[313,324]
                        object: Identifier[313,320] name="console"
                        property: Identifier[321,324] name="log"
                      arguments: MemberExpression[325,335]
                        object: Identifier[325,330] name="inner"
                        property: Identifier[331,335] name="name"
            body[1]: VariableDeclaration[344,392] kind="const"
              declarations: VariableDeclarator[350,391]
                id: Identifier[350,356] name="report"
                init: ArrowFunctionExpression[359,391] expression
                  body: CallExpression[365,391]
                    callee: MemberExpression[365,376]
                      object: Identifier[365,372] name="console"
                      property: Identifier[373,376] name="log"
                    arguments: MemberExpression[377,390]
                      object: Identifier[377,382] name="error"
                      property: Identifier[383,390] name="message"
  body[2]: ExpressionStatement[398,427]
    expression: CallExpression[398,426]
      callee: MemberExpression[398,409]
        object: Identifier[398,405] name="console"
        property: Identifier[406,409] name="log"
      arguments: CallExpression[410,425]
        callee: Identifier[410,416] name="settle"
        arguments: ArrowFunctionExpression[417,424] expression
          body: Literal[423,424] value=1 raw="1"
  body[3]: ExpressionStatement[428,490]
    expression: CallExpression[428,489]
      callee: MemberExpression[428,439]
        object: Identifier[428,435] name="console"
        property: Identifier[436,439] name="log"
      arguments: CallExpression[442,487]
        callee: Identifier[442,448] name="settle"
        arguments: ArrowFunctionExpression[449,486]
          body: BlockStatement[455,486]
            body: ThrowStatement[459,483]
              argument: NewExpression[465,482]
                callee: Identifier[469,474] name="Error"
                arguments: Literal[475,481] value="boom" raw="\"boom\""
  body[4]: ExpressionStatement[491,499]
    expression: CallExpression[491,498]
      callee: Identifier[491,496] name="early"
```

## prints {"mode":"beautify"}: code

```
function settle(run) {
  try {
    return run();
  } catch (error) {
    const describe =
      () => {
        let text;
        return text = `failed: ${error.message}`;
      };
    return describe();
  } finally {}
}
function early() {
  try {
    throw new Error("early");
  } catch (error) {
    try {
      report();
    } catch (inner) {
      console.log(inner.name);
    }
    const report = () => console.log(error.message);
  }
}
console.log(settle(() => 1));
console.log(
  settle(
    () => {
      throw new Error("boom");
    }
  )
);
early();
```

## prints {"mode":"minify"}: code

```
function settle(run){try{return run()}catch(error){const describe=()=>{let text;return text=`failed: ${error.message}`};return describe()}finally{}}function early(){try{throw new Error("early")}catch(error){try{report()}catch(inner){console.log(inner.name)}const report=()=>console.log(error.message)}}console.log(settle(()=>1));console.log(settle(()=>{throw new Error("boom")}));early();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function settle(run){try{return run()}catch(error){return`failed: ${error.message}`}}function early(){try{throw Error("early")}catch(error){try{report()}catch(inner){console.log(inner.name)}let report=()=>console.log(error.message)}}console.log(settle(()=>1)),console.log(settle(()=>{throw Error("boom")})),early();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function settle(run){try{return run()}catch(error){return`failed: ${error.message}`}}function early(){try{throw Error(`early`)}catch(error){try{report()}catch(inner){console.log(inner.name)}let report=()=>console.log(error.message)}}console.log(settle(()=>1)),console.log(settle(()=>{throw Error(`boom`)})),early();
```

## prints {"mode":"copy"}: code

```
function settle(run) {
	try {
		return run();
	} catch (error) {
		const describe = () => {
			let text;
			return (text = `failed: ${error.message}`);
		};
		return describe();
	} finally {
	}
}
function early() {
	try {
		throw new Error("early");
	} catch (error) {
		try {
			report();
		} catch (inner) {
			console.log(inner.name);
		}
		const report = () => console.log(error.message);
	}
}
console.log(settle(() => 1));
console.log(
	settle(() => {
		throw new Error("boom");
	})
);
early();

```
