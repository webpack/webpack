## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] name[20,23] name[24,29] ;[29,30] return[32,38] typeof[39,45] name[46,51] ;[51,52] }[53,54] function[55,63] name[64,68] ([68,69] name[69,74] )[74,75] {[76,77] var[79,82] name[83,87] =[88,89] [[90,91] ][91,92] ;[92,93] for[95,98] ([99,100] var[100,103] name[104,105] =[106,107] num[108,109] ;[109,110] name[111,112] </>/<=/>=[113,114] name[115,120] ;[120,121] name[122,123] ++/--[123,125] )[125,126] {[127,128] var[131,134] name[135,142] ;[142,143] name[146,149] name[150,156] ;[156,157] name[160,164] .[164,165] name[165,169] ([169,170] typeof[170,176] name[177,184] ,[184,185] typeof[186,192] name[193,199] )[199,200] ;[200,201] }[203,204] return[206,212] name[213,217] ;[217,218] }[219,220] function[221,229] name[230,239] ([239,240] )[240,241] {[242,243] comment[245,256|247,254|245,247]/* var[258,261] name[262,267] ;[267,268] return[270,276] typeof[277,283] name[284,289] ;[289,290] }[291,292] function[293,301] name[302,307] ([307,308] )[308,309] {[310,311] try[313,316] {[317,318] return[321,327] typeof[328,334] name[335,340] ;[340,341] }[343,344] catch[345,350] ([351,352] name[352,357] )[357,358] {[359,360] return[363,369] name[370,375] .[375,376] name[376,380] ;[380,381] }[383,384] finally[385,392] {[393,394] comment[397,439|399,439|397,399]// name[442,445] name[446,451] ;[451,452] }[454,455] }[456,457] name[458,465] .[465,466] name[466,469] ([469,470] name[470,475] ([475,476] )[476,477] ,[477,478] name[479,483] ([483,484] num[484,485] )[485,486] ,[486,487] name[488,497] ([497,498] )[498,499] ,[499,500] name[501,506] ([506,507] )[507,508] )[508,509] ;[509,510] end=511
```

## parses: tree

```
Program[0,511] sourceType="module"
  body[0]: FunctionDeclaration[0,54]
    id: Identifier[9,14] name="block"
    body: BlockStatement[17,54]
      body[0]: VariableDeclaration[20,30] kind="let"
        declarations: VariableDeclarator[24,29]
          id: Identifier[24,29] name="unset"
      body[1]: ReturnStatement[32,52]
        argument: UnaryExpression[39,51] prefix operator="typeof"
          argument: Identifier[46,51] name="unset"
  body[1]: FunctionDeclaration[55,220]
    id: Identifier[64,68] name="loop"
    params: Identifier[69,74] name="limit"
    body: BlockStatement[76,220]
      body[0]: VariableDeclaration[79,93] kind="var"
        declarations: VariableDeclarator[83,92]
          id: Identifier[83,87] name="seen"
          init: ArrayExpression[90,92]
      body[1]: ForStatement[95,204]
        init: VariableDeclaration[100,109] kind="var"
          declarations: VariableDeclarator[104,109]
            id: Identifier[104,105] name="i"
            init: Literal[108,109] value=0 raw="0"
        test: BinaryExpression[111,120] operator="<"
          left: Identifier[111,112] name="i"
          right: Identifier[115,120] name="limit"
        update: UpdateExpression[122,125] operator="++"
          argument: Identifier[122,123] name="i"
        body: BlockStatement[127,204]
          body[0]: VariableDeclaration[131,143] kind="var"
            declarations: VariableDeclarator[135,142]
              id: Identifier[135,142] name="hoisted"
          body[1]: VariableDeclaration[146,157] kind="let"
            declarations: VariableDeclarator[150,156]
              id: Identifier[150,156] name="scoped"
          body[2]: ExpressionStatement[160,201]
            expression: CallExpression[160,200]
              callee: MemberExpression[160,169]
                object: Identifier[160,164] name="seen"
                property: Identifier[165,169] name="push"
              arguments[0]: UnaryExpression[170,184] prefix operator="typeof"
                argument: Identifier[177,184] name="hoisted"
              arguments[1]: UnaryExpression[186,199] prefix operator="typeof"
                argument: Identifier[193,199] name="scoped"
      body[2]: ReturnStatement[206,218]
        argument: Identifier[213,217] name="seen"
  body[2]: FunctionDeclaration[221,292]
    id: Identifier[230,239] name="commented"
    body: BlockStatement[242,292]
      body[0]: VariableDeclaration[258,268] kind="var"
        declarations: VariableDeclarator[262,267]
          id: Identifier[262,267] name="noted"
      body[1]: ReturnStatement[270,290]
        argument: UnaryExpression[277,289] prefix operator="typeof"
          argument: Identifier[284,289] name="noted"
  body[3]: FunctionDeclaration[293,457]
    id: Identifier[302,307] name="early"
    body: BlockStatement[310,457]
      body: TryStatement[313,455]
        block: BlockStatement[317,344]
          body: ReturnStatement[321,341]
            argument: UnaryExpression[328,340] prefix operator="typeof"
              argument: Identifier[335,340] name="later"
        handler: CatchClause[345,384]
          param: Identifier[352,357] name="error"
          body: BlockStatement[359,384]
            body: ReturnStatement[363,381]
              argument: MemberExpression[370,380]
                object: Identifier[370,375] name="error"
                property: Identifier[376,380] name="name"
        finalizer: BlockStatement[393,455]
          body: VariableDeclaration[442,452] kind="let"
            declarations: VariableDeclarator[446,451]
              id: Identifier[446,451] name="later"
  body[4]: ExpressionStatement[458,510]
    expression: CallExpression[458,509]
      callee: MemberExpression[458,469]
        object: Identifier[458,465] name="console"
        property: Identifier[466,469] name="log"
      arguments[0]: CallExpression[470,477]
        callee: Identifier[470,475] name="block"
      arguments[1]: CallExpression[479,486]
        callee: Identifier[479,483] name="loop"
        arguments: Literal[484,485] value=2 raw="2"
      arguments[2]: CallExpression[488,499]
        callee: Identifier[488,497] name="commented"
      arguments[3]: CallExpression[501,508]
        callee: Identifier[501,506] name="early"
```

## prints {"mode":"beautify"}: code

```
function block() {
  let unset;
  return typeof unset;
}
function loop(limit) {
  var seen = [];
  for (var i = 0; i < limit; i++) {
    var hoisted;
    let scoped;
    seen.push(typeof hoisted, typeof scoped);
  }
  return seen;
}
function commented() {
  var noted;
  return typeof noted;
}
function early() {
  try {
    return typeof later;
  } catch (error) {
    return error.name;
  } finally {
    let later;
  }
}
console.log(block(), loop(2), commented(), early());
```

## prints {"mode":"minify"}: code

```
function block(){let unset;return typeof unset}function loop(limit){var seen=[];for(var i=0;i<limit;i++){var hoisted;let scoped;seen.push(typeof hoisted,typeof scoped)}return seen}function commented(){var noted;return typeof noted}function early(){try{return typeof later}catch(error){return error.name}finally{let later}}console.log(block(),loop(2),commented(),early());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function block(){return"undefined"}function loop(limit){for(var seen=[],i=0;i<limit;i++)seen.push("undefined","undefined");return seen}
/*! kept */function commented(){return"undefined"}function early(){try{return typeof later}catch(error){return error.name}}console.log(block(),loop(2),commented(),early());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function block(){return"undefined"}function loop(e){for(var t=[],o=0;o<e;o++)t.push("undefined","undefined");return t}
/*! kept */function commented(){return"undefined"}function early(){try{return typeof later}catch(e){return e.name}}console.log(block(),loop(2),commented(),early());
```

## prints {"mode":"copy"}: code

```
function block() {
	let unset;
	return typeof unset;
}
function loop(limit) {
	var seen = [];
	for (var i = 0; i < limit; i++) {
		var hoisted;
		let scoped;
		seen.push(typeof hoisted, typeof scoped);
	}
	return seen;
}
function commented() {
	/*! kept */
	var noted;
	return typeof noted;
}
function early() {
	try {
		return typeof later;
	} catch (error) {
		return error.name;
	} finally {
		// eslint-disable-next-line no-unused-vars
		let later;
	}
}
console.log(block(), loop(2), commented(), early());

```
