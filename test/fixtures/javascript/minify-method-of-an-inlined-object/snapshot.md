## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[4,6] {[7,8] function[10,18] *[18,19] name[20,23] ([23,24] name[24,29] )[29,30] {[31,32] name[35,42] .[42,43] name[43,46] ([46,47] name[47,52] )[52,53] ;[53,54] name[57,62] num[63,64] ;[64,65] }[67,68] const[70,75] name[76,79] =[80,81] {[82,83] name[84,85] ([85,86] )[86,87] {[88,89] }[89,90] ,[90,91] name[92,93] :[93,94] function[95,103] ([104,105] )[105,106] {[107,108] }[108,109] }[110,111] ;[111,112] var[114,117] name[118,127] =[128,129] comment[130,143|132,141|130,132]/* name[144,147] .[147,148] name[148,149] ([149,150] ...[150,153] name[153,156] ([156,157] string[157,160|158,159]="a" )[160,161] )[161,162] ;[162,163] name[165,168] .[168,169] name[169,170] ([170,171] ...[171,174] name[174,177] ([177,178] string[178,181|179,180]="b" )[181,182] )[182,183] ;[183,184] const[186,191] name[192,197] =[198,199] {[200,201] name[204,207] ([207,208] name[208,213] )[213,214] {[215,216] name[220,227] .[227,228] name[228,231] ([231,232] name[232,237] )[237,238] ;[238,239] }[242,243] ,[243,244] *[247,248] name[248,253] ([253,254] )[254,255] {[256,257] name[261,266] num[267,268] ;[268,269] }[272,273] ,[273,274] name[277,282] name[283,288] ([288,289] )[289,290] {[291,292] return[296,302] num[303,304] ;[304,305] }[308,309] }[311,312] ;[312,313] name[315,320] .[320,321] name[321,324] ([324,325] num[325,326] )[326,327] ;[327,328] name[330,337] .[337,338] name[338,341] ([341,342] [[342,343] ...[343,346] name[346,351] .[351,352] name[352,357] ([357,358] )[358,359] ][359,360] )[360,361] ;[361,362] name[364,369] .[369,370] name[370,375] ([375,376] )[376,377] .[377,378] name[378,382] ([382,383] name[383,390] .[390,391] name[391,394] )[394,395] ;[395,396] const[398,403] name[404,408] =[409,410] {[411,412] name[415,418] ([418,419] )[419,420] {[421,422] return[426,432] this[433,437] ;[437,438] }[441,442] ,[442,443] name[446,448] ([448,449] )[449,450] {[451,452] }[452,453] }[455,456] ;[456,457] name[459,463] .[463,464] name[464,467] ([467,468] )[468,469] ;[469,470] name[472,476] .[476,477] name[477,479] ([479,480] )[480,481] ;[481,482] }[483,484] )[484,485] ([485,486] )[486,487] ;[487,488] end=489
```

## parses: tree

```
Program[0,489] sourceType="module"
  body: ExpressionStatement[0,488]
    expression: CallExpression[0,487]
      callee: ArrowFunctionExpression[1,484]
        body: BlockStatement[7,484]
          body[0]: FunctionDeclaration[10,68] generator
            id: Identifier[20,23] name="gen"
            params: Identifier[24,29] name="label"
            body: BlockStatement[31,68]
              body[0]: ExpressionStatement[35,54]
                expression: CallExpression[35,53]
                  callee: MemberExpression[35,46]
                    object: Identifier[35,42] name="console"
                    property: Identifier[43,46] name="log"
                  arguments: Identifier[47,52] name="label"
              body[1]: ExpressionStatement[57,65]
                expression: YieldExpression[57,64]
                  argument: Literal[63,64] value=1 raw="1"
          body[1]: VariableDeclaration[70,112] kind="const"
            declarations: VariableDeclarator[76,111]
              id: Identifier[76,79] name="api"
              init: ObjectExpression[82,111]
                properties[0]: Property[84,90] method kind="init"
                  key: Identifier[84,85] name="h"
                  value: FunctionExpression[85,90]
                    body: BlockStatement[88,90]
                properties[1]: Property[92,109] kind="init"
                  key: Identifier[92,93] name="H"
                  value: FunctionExpression[95,109]
                    body: BlockStatement[107,109]
          body[2]: VariableDeclaration[114,163] kind="var"
            declarations: VariableDeclarator[118,162]
              id: Identifier[118,127] name="annotated"
              init: CallExpression[144,162]
                callee: MemberExpression[144,149]
                  object: Identifier[144,147] name="api"
                  property: Identifier[148,149] name="h"
                arguments: SpreadElement[150,161]
                  argument: CallExpression[153,161]
                    callee: Identifier[153,156] name="gen"
                    arguments: Literal[157,160] value="a" raw="\"a\""
          body[3]: ExpressionStatement[165,184]
            expression: CallExpression[165,183]
              callee: MemberExpression[165,170]
                object: Identifier[165,168] name="api"
                property: Identifier[169,170] name="H"
              arguments: SpreadElement[171,182]
                argument: CallExpression[174,182]
                  callee: Identifier[174,177] name="gen"
                  arguments: Literal[178,181] value="b" raw="\"b\""
          body[4]: VariableDeclaration[186,313] kind="const"
            declarations: VariableDeclarator[192,312]
              id: Identifier[192,197] name="other"
              init: ObjectExpression[200,312]
                properties[0]: Property[204,243] method kind="init"
                  key: Identifier[204,207] name="log"
                  value: FunctionExpression[207,243]
                    params: Identifier[208,213] name="value"
                    body: BlockStatement[215,243]
                      body: ExpressionStatement[220,239]
                        expression: CallExpression[220,238]
                          callee: MemberExpression[220,231]
                            object: Identifier[220,227] name="console"
                            property: Identifier[228,231] name="log"
                          arguments: Identifier[232,237] name="value"
                properties[1]: Property[247,273] method kind="init"
                  key: Identifier[248,253] name="steps"
                  value: FunctionExpression[253,273] generator
                    body: BlockStatement[256,273]
                      body: ExpressionStatement[261,269]
                        expression: YieldExpression[261,268]
                          argument: Literal[267,268] value=2 raw="2"
                properties[2]: Property[277,309] method kind="init"
                  key: Identifier[283,288] name="later"
                  value: FunctionExpression[288,309] async
                    body: BlockStatement[291,309]
                      body: ReturnStatement[296,305]
                        argument: Literal[303,304] value=3 raw="3"
          body[5]: ExpressionStatement[315,328]
            expression: CallExpression[315,327]
              callee: MemberExpression[315,324]
                object: Identifier[315,320] name="other"
                property: Identifier[321,324] name="log"
              arguments: Literal[325,326] value=1 raw="1"
          body[6]: ExpressionStatement[330,362]
            expression: CallExpression[330,361]
              callee: MemberExpression[330,341]
                object: Identifier[330,337] name="console"
                property: Identifier[338,341] name="log"
              arguments: ArrayExpression[342,360]
                elements: SpreadElement[343,359]
                  argument: CallExpression[346,359]
                    callee: MemberExpression[346,357]
                      object: Identifier[346,351] name="other"
                      property: Identifier[352,357] name="steps"
          body[7]: ExpressionStatement[364,396]
            expression: CallExpression[364,395]
              callee: MemberExpression[364,382]
                object: CallExpression[364,377]
                  callee: MemberExpression[364,375]
                    object: Identifier[364,369] name="other"
                    property: Identifier[370,375] name="later"
                property: Identifier[378,382] name="then"
              arguments: MemberExpression[383,394]
                object: Identifier[383,390] name="console"
                property: Identifier[391,394] name="log"
          body[8]: VariableDeclaration[398,457] kind="const"
            declarations: VariableDeclarator[404,456]
              id: Identifier[404,408] name="kept"
              init: ObjectExpression[411,456]
                properties[0]: Property[415,442] method kind="init"
                  key: Identifier[415,418] name="run"
                  value: FunctionExpression[418,442]
                    body: BlockStatement[421,442]
                      body: ReturnStatement[426,438]
                        argument: ThisExpression[433,437]
                properties[1]: Property[446,453] method kind="init"
                  key: Identifier[446,448] name="go"
                  value: FunctionExpression[448,453]
                    body: BlockStatement[451,453]
          body[9]: ExpressionStatement[459,470]
            expression: CallExpression[459,469]
              callee: MemberExpression[459,467]
                object: Identifier[459,463] name="kept"
                property: Identifier[464,467] name="run"
          body[10]: ExpressionStatement[472,482]
            expression: CallExpression[472,481]
              callee: MemberExpression[472,479]
                object: Identifier[472,476] name="kept"
                property: Identifier[477,479] name="go"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    function* gen(label) {
      console.log(label);
      yield 1;
    }
    const api = { h() {}, H: function() {} };
    var annotated = api.h(...gen("a"));
    api.H(...gen("b"));
    const other =
      {
        log(value) {
          console.log(value);
        },
        * steps() {
          yield 2;
        },
        async later() {
          return 3;
        }
      };
    other.log(1);
    console.log([...other.steps()]);
    other.later().then(console.log);
    const kept =
      {
        run() {
          return this;
        },
        go() {}
      };
    kept.run();
    kept.go();
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{function*gen(label){console.log(label);yield 1}const api={h(){},H:function(){}};var annotated=api.h(...gen("a"));api.H(...gen("b"));const other={log(value){console.log(value)},*steps(){yield 2},async later(){return 3}};other.log(1);console.log([...other.steps()]);other.later().then(console.log);const kept={run(){return this},go(){}};kept.run();kept.go()})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(()=>{function*gen(label){console.log(label),yield 1}[...gen("a")],[...gen("b")],console.log(1),console.log([...function*(){yield 2}()]),async function(){return 3}().then(console.log);let kept={run(){return this},go(){}};kept.run(),kept.go()})();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
(()=>{function*gen(label){console.log(label),yield 1}[...gen(`a`)],[...gen(`b`)],console.log(1),console.log([...function*(){yield 2}()]),async function(){return 3}().then(console.log);let kept={run(){return this},go(){}};kept.run(),kept.go()})();
```

## prints {"mode":"copy"}: code

```
(() => {
	function* gen(label) {
		console.log(label);
		yield 1;
	}
	const api = { h() {}, H: function () {} };
	var annotated = /*#__PURE__*/ api.h(...gen("a"));
	api.H(...gen("b"));
	const other = {
		log(value) {
			console.log(value);
		},
		*steps() {
			yield 2;
		},
		async later() {
			return 3;
		}
	};
	other.log(1);
	console.log([...other.steps()]);
	other.later().then(console.log);
	const kept = {
		run() {
			return this;
		},
		go() {}
	};
	kept.run();
	kept.go();
})();

```
