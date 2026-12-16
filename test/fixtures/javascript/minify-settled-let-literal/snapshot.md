## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] )[17,18] {[19,20] name[22,25] name[26,29] ;[29,30] const[32,37] name[38,41] =[42,43] ([44,45] ([45,46] )[46,47] =>[48,50] {[51,52] name[53,56] =[57,58] {[59,60] }[60,61] }[62,63] )[63,64] ([64,65] )[65,66] ;[66,67] name[69,72] .[72,73] name[73,76] =[77,78] name[79,82] ;[82,83] return[85,91] name[92,95] ;[95,96] }[97,98] name[99,106] .[106,107] name[107,110] ([110,111] name[111,118] ([118,119] )[119,120] )[120,121] ;[121,122] function[123,131] name[132,147] ([147,148] )[148,149] {[150,151] function[153,161] name[162,166] ([166,167] )[167,168] {[169,170] return[171,177] name[178,181] ;[181,182] }[183,184] name[186,189] name[190,193] ;[193,194] const[196,201] name[202,205] =[206,207] ([208,209] ([209,210] )[210,211] =>[212,214] {[215,216] name[217,220] =[221,222] name[223,227] ([227,228] )[228,229] }[230,231] )[231,232] ([232,233] )[233,234] ;[234,235] return[237,243] [[244,245] name[245,248] ,[248,249] name[250,253] ][253,254] ;[254,255] }[256,257] name[258,265] .[265,266] name[266,269] ([269,270] name[270,285] ([285,286] )[286,287] )[287,288] ;[288,289] function[290,298] name[299,307] ([307,308] )[308,309] {[310,311] function[313,321] name[322,326] ([326,327] )[327,328] {[329,330] return[331,337] name[338,341] ;[341,342] }[343,344] name[346,349] name[350,353] ;[353,354] try[356,359] {[360,361] const[364,369] name[370,373] =[374,375] ([376,377] ([377,378] )[378,379] =>[380,382] {[383,384] name[385,388] =[389,390] name[391,403] }[404,405] )[405,406] ([406,407] )[407,408] ;[408,409] return[412,418] [[419,420] name[420,423] ,[423,424] name[425,428] ][428,429] ;[429,430] }[432,433] catch[434,439] ([440,441] name[441,446] )[446,447] {[448,449] return[450,456] [[457,458] name[458,462] ([462,463] )[463,464] ,[464,465] name[466,471] .[471,472] name[472,476] ][476,477] ;[477,478] }[479,480] }[481,482] name[483,490] .[490,491] name[491,494] ([494,495] name[495,503] ([503,504] )[504,505] )[505,506] ;[506,507] function[508,516] name[517,525] ([525,526] )[526,527] {[528,529] name[531,534] name[535,538] ;[538,539] const[541,546] name[547,550] =[551,552] ([553,554] ([554,555] )[555,556] =>[557,559] {[560,561] name[562,569] .[569,570] name[570,573] ([573,574] string[574,582|575,581]="before" )[582,583] ;[583,584] name[585,588] =[589,590] {[591,592] }[592,593] }[594,595] )[595,596] ([596,597] )[597,598] ;[598,599] return[601,607] [[608,609] name[609,612] ,[612,613] name[614,617] ][617,618] ;[618,619] }[620,621] name[622,629] .[629,630] name[630,633] ([633,634] name[634,642] ([642,643] )[643,644] )[644,645] ;[645,646] function[647,655] name[656,666] ([666,667] )[667,668] {[669,670] name[672,675] name[676,679] ;[679,680] const[682,687] name[688,691] =[692,693] ([694,695] ([695,696] )[696,697] =>[698,700] {[701,702] name[703,706] =[707,708] {[709,710] }[710,711] ;[711,712] return[713,719] num[720,721] }[722,723] )[723,724] ([724,725] )[725,726] ;[726,727] return[729,735] [[736,737] name[737,740] ,[740,741] name[742,745] ][745,746] ;[746,747] }[748,749] name[750,757] .[757,758] name[758,761] ([761,762] name[762,772] ([772,773] )[773,774] )[774,775] ;[775,776] end=777
```

## parses: tree

```
Program[0,777] sourceType="module"
  body[0]: FunctionDeclaration[0,98]
    id: Identifier[9,16] name="wrapper"
    body: BlockStatement[19,98]
      body[0]: VariableDeclaration[22,30] kind="let"
        declarations: VariableDeclarator[26,29]
          id: Identifier[26,29] name="foo"
      body[1]: VariableDeclaration[32,67] kind="const"
        declarations: VariableDeclarator[38,66]
          id: Identifier[38,41] name="bar"
          init: CallExpression[44,66]
            callee: ArrowFunctionExpression[45,63]
              body: BlockStatement[51,63]
                body: ExpressionStatement[53,61]
                  expression: AssignmentExpression[53,61] operator="="
                    left: Identifier[53,56] name="foo"
                    right: ObjectExpression[59,61]
      body[2]: ExpressionStatement[69,83]
        expression: AssignmentExpression[69,82] operator="="
          left: MemberExpression[69,76]
            object: Identifier[69,72] name="foo"
            property: Identifier[73,76] name="bar"
          right: Identifier[79,82] name="bar"
      body[3]: ReturnStatement[85,96]
        argument: Identifier[92,95] name="foo"
  body[1]: ExpressionStatement[99,122]
    expression: CallExpression[99,121]
      callee: MemberExpression[99,110]
        object: Identifier[99,106] name="console"
        property: Identifier[107,110] name="log"
      arguments: CallExpression[111,120]
        callee: Identifier[111,118] name="wrapper"
  body[2]: FunctionDeclaration[123,257]
    id: Identifier[132,147] name="initializedRead"
    body: BlockStatement[150,257]
      body[0]: FunctionDeclaration[153,184]
        id: Identifier[162,166] name="read"
        body: BlockStatement[169,184]
          body: ReturnStatement[171,182]
            argument: Identifier[178,181] name="foo"
      body[1]: VariableDeclaration[186,194] kind="let"
        declarations: VariableDeclarator[190,193]
          id: Identifier[190,193] name="foo"
      body[2]: VariableDeclaration[196,235] kind="const"
        declarations: VariableDeclarator[202,234]
          id: Identifier[202,205] name="bar"
          init: CallExpression[208,234]
            callee: ArrowFunctionExpression[209,231]
              body: BlockStatement[215,231]
                body: ExpressionStatement[217,229]
                  expression: AssignmentExpression[217,229] operator="="
                    left: Identifier[217,220] name="foo"
                    right: CallExpression[223,229]
                      callee: Identifier[223,227] name="read"
      body[3]: ReturnStatement[237,255]
        argument: ArrayExpression[244,254]
          elements[0]: Identifier[245,248] name="foo"
          elements[1]: Identifier[250,253] name="bar"
  body[3]: ExpressionStatement[258,289]
    expression: CallExpression[258,288]
      callee: MemberExpression[258,269]
        object: Identifier[258,265] name="console"
        property: Identifier[266,269] name="log"
      arguments: CallExpression[270,287]
        callee: Identifier[270,285] name="initializedRead"
  body[4]: FunctionDeclaration[290,482]
    id: Identifier[299,307] name="throwing"
    body: BlockStatement[310,482]
      body[0]: FunctionDeclaration[313,344]
        id: Identifier[322,326] name="read"
        body: BlockStatement[329,344]
          body: ReturnStatement[331,342]
            argument: Identifier[338,341] name="foo"
      body[1]: VariableDeclaration[346,354] kind="let"
        declarations: VariableDeclarator[350,353]
          id: Identifier[350,353] name="foo"
      body[2]: TryStatement[356,480]
        block: BlockStatement[360,433]
          body[0]: VariableDeclaration[364,409] kind="const"
            declarations: VariableDeclarator[370,408]
              id: Identifier[370,373] name="bar"
              init: CallExpression[376,408]
                callee: ArrowFunctionExpression[377,405]
                  body: BlockStatement[383,405]
                    body: ExpressionStatement[385,403]
                      expression: AssignmentExpression[385,403] operator="="
                        left: Identifier[385,388] name="foo"
                        right: Identifier[391,403] name="missingValue"
          body[1]: ReturnStatement[412,430]
            argument: ArrayExpression[419,429]
              elements[0]: Identifier[420,423] name="foo"
              elements[1]: Identifier[425,428] name="bar"
        handler: CatchClause[434,480]
          param: Identifier[441,446] name="error"
          body: BlockStatement[448,480]
            body: ReturnStatement[450,478]
              argument: ArrayExpression[457,477]
                elements[0]: CallExpression[458,464]
                  callee: Identifier[458,462] name="read"
                elements[1]: MemberExpression[466,476]
                  object: Identifier[466,471] name="error"
                  property: Identifier[472,476] name="name"
  body[5]: ExpressionStatement[483,507]
    expression: CallExpression[483,506]
      callee: MemberExpression[483,494]
        object: Identifier[483,490] name="console"
        property: Identifier[491,494] name="log"
      arguments: CallExpression[495,505]
        callee: Identifier[495,503] name="throwing"
  body[6]: FunctionDeclaration[508,621]
    id: Identifier[517,525] name="prefixed"
    body: BlockStatement[528,621]
      body[0]: VariableDeclaration[531,539] kind="let"
        declarations: VariableDeclarator[535,538]
          id: Identifier[535,538] name="foo"
      body[1]: VariableDeclaration[541,599] kind="const"
        declarations: VariableDeclarator[547,598]
          id: Identifier[547,550] name="bar"
          init: CallExpression[553,598]
            callee: ArrowFunctionExpression[554,595]
              body: BlockStatement[560,595]
                body[0]: ExpressionStatement[562,584]
                  expression: CallExpression[562,583]
                    callee: MemberExpression[562,573]
                      object: Identifier[562,569] name="console"
                      property: Identifier[570,573] name="log"
                    arguments: Literal[574,582] value="before" raw="\"before\""
                body[1]: ExpressionStatement[585,593]
                  expression: AssignmentExpression[585,593] operator="="
                    left: Identifier[585,588] name="foo"
                    right: ObjectExpression[591,593]
      body[2]: ReturnStatement[601,619]
        argument: ArrayExpression[608,618]
          elements[0]: Identifier[609,612] name="foo"
          elements[1]: Identifier[614,617] name="bar"
  body[7]: ExpressionStatement[622,646]
    expression: CallExpression[622,645]
      callee: MemberExpression[622,633]
        object: Identifier[622,629] name="console"
        property: Identifier[630,633] name="log"
      arguments: CallExpression[634,644]
        callee: Identifier[634,642] name="prefixed"
  body[8]: FunctionDeclaration[647,749]
    id: Identifier[656,666] name="readResult"
    body: BlockStatement[669,749]
      body[0]: VariableDeclaration[672,680] kind="let"
        declarations: VariableDeclarator[676,679]
          id: Identifier[676,679] name="foo"
      body[1]: VariableDeclaration[682,727] kind="const"
        declarations: VariableDeclarator[688,726]
          id: Identifier[688,691] name="bar"
          init: CallExpression[694,726]
            callee: ArrowFunctionExpression[695,723]
              body: BlockStatement[701,723]
                body[0]: ExpressionStatement[703,712]
                  expression: AssignmentExpression[703,711] operator="="
                    left: Identifier[703,706] name="foo"
                    right: ObjectExpression[709,711]
                body[1]: ReturnStatement[713,721]
                  argument: Literal[720,721] value=3 raw="3"
      body[2]: ReturnStatement[729,747]
        argument: ArrayExpression[736,746]
          elements[0]: Identifier[737,740] name="foo"
          elements[1]: Identifier[742,745] name="bar"
  body[9]: ExpressionStatement[750,776]
    expression: CallExpression[750,775]
      callee: MemberExpression[750,761]
        object: Identifier[750,757] name="console"
        property: Identifier[758,761] name="log"
      arguments: CallExpression[762,774]
        callee: Identifier[762,772] name="readResult"
```

## prints {"mode":"beautify"}: code

```
function wrapper() {
  let foo;
  const bar =
    (
      () => {
        foo = {};
      }
    )();
  foo.bar = bar;
  return foo;
}
console.log(wrapper());
function initializedRead() {
  function read() {
    return foo;
  }
  let foo;
  const bar =
    (
      () => {
        foo = read();
      }
    )();
  return [foo, bar];
}
console.log(initializedRead());
function throwing() {
  function read() {
    return foo;
  }
  let foo;
  try {
    const bar =
      (
        () => {
          foo = missingValue;
        }
      )();
    return [foo, bar];
  } catch (error) {
    return [read(), error.name];
  }
}
console.log(throwing());
function prefixed() {
  let foo;
  const bar =
    (
      () => {
        console.log("before");
        foo = {};
      }
    )();
  return [foo, bar];
}
console.log(prefixed());
function readResult() {
  let foo;
  const bar =
    (
      () => {
        foo = {};
        return 3;
      }
    )();
  return [foo, bar];
}
console.log(readResult());
```

## prints {"mode":"minify"}: code

```
function wrapper(){let foo;const bar=(()=>{foo={}})();foo.bar=bar;return foo}console.log(wrapper());function initializedRead(){function read(){return foo}let foo;const bar=(()=>{foo=read()})();return[foo,bar]}console.log(initializedRead());function throwing(){function read(){return foo}let foo;try{const bar=(()=>{foo=missingValue})();return[foo,bar]}catch(error){return[read(),error.name]}}console.log(throwing());function prefixed(){let foo;const bar=(()=>{console.log("before");foo={}})();return[foo,bar]}console.log(prefixed());function readResult(){let foo;const bar=(()=>{foo={};return 3})();return[foo,bar]}console.log(readResult());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function wrapper(){let foo={};return foo.bar=void 0,foo}console.log(wrapper());function initializedRead(){let foo;foo=foo;return[foo,void 0]}console.log(initializedRead());function throwing(){let foo;try{foo=missingValue;return[foo,void 0]}catch(error){return[foo,error.name]}}console.log(throwing());function prefixed(){let foo;console.log("before"),foo={};return[foo,void 0]}console.log(prefixed());function readResult(){let foo;foo={};return[foo,3]}console.log(readResult());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function wrapper(){let o={};return o.bar=void 0,o}console.log(wrapper());function initializedRead(){let o;o=o;return[o,void 0]}console.log(initializedRead());function throwing(){let o;try{o=missingValue;return[o,void 0]}catch(r){return[o,r.name]}}console.log(throwing());function prefixed(){let o;console.log("before"),o={};return[o,void 0]}console.log(prefixed());function readResult(){let o;o={};return[o,3]}console.log(readResult());
```

## prints {"mode":"copy"}: code

```
function wrapper() {
	let foo;
	const bar = (() => { foo = {} })();
	foo.bar = bar;
	return foo;
}
console.log(wrapper());
function initializedRead() {
	function read() { return foo; }
	let foo;
	const bar = (() => { foo = read() })();
	return [foo, bar];
}
console.log(initializedRead());
function throwing() {
	function read() { return foo; }
	let foo;
	try {
		const bar = (() => { foo = missingValue })();
		return [foo, bar];
	} catch (error) { return [read(), error.name]; }
}
console.log(throwing());
function prefixed() {
	let foo;
	const bar = (() => { console.log("before"); foo = {} })();
	return [foo, bar];
}
console.log(prefixed());
function readResult() {
	let foo;
	const bar = (() => { foo = {}; return 3 })();
	return [foo, bar];
}
console.log(readResult());

```
