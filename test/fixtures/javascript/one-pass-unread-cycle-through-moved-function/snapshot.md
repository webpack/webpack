## tokenizes: tokens

```
name[0,1] ([1,2] ([2,3] )[3,4] =>[5,7] {[8,9] function[11,19] name[20,25] ([25,26] )[26,27] {[28,29] name[32,33] ([33,34] name[34,38] )[38,39] ;[39,40] }[42,43] function[45,53] name[54,60] ([60,61] )[61,62] {[63,64] name[67,72] ([72,73] name[73,78] )[78,79] ;[79,80] }[82,83] function[85,93] name[94,98] ([98,99] )[99,100] {[101,102] name[105,111] ([111,112] )[112,113] ;[113,114] }[116,117] }[118,119] )[119,120] ;[120,121] var[122,125] name[126,133] =[134,135] {[136,137] num[139,140] ([140,141] )[141,142] {[143,144] name[147,152] function[153,161] name[162,166] ([166,167] )[167,168] {[169,170] if[174,176] ([177,178] name[178,183] )[183,184] name[185,190] name[191,198] ([198,199] )[199,200] ;[200,201] }[204,205] name[208,213] function[214,222] name[223,230] ([230,231] )[231,232] {[233,234] if[238,240] ([241,242] name[242,244] )[244,245] name[246,251] name[252,256] ([256,257] )[257,258] ;[258,259] }[262,263] name[266,271] function[272,280] name[281,287] ([287,288] )[288,289] {[290,291] name[295,300] name[301,305] ([305,306] )[306,307] ;[307,308] }[311,312] }[314,315] }[316,317] ;[317,318] function[319,327] name[328,332] ([332,333] name[333,335] )[335,336] {[337,338] name[340,347] [[347,348] name[348,350] ][350,351] ([351,352] )[352,353] ;[353,354] }[355,356] name[357,361] ([361,362] num[362,363] )[363,364] ;[364,365] function[366,374] name[375,376] ([376,377] name[377,385] )[385,386] {[387,388] name[390,398] ([398,399] )[399,400] ;[400,401] name[403,410] .[410,411] name[411,414] ([414,415] string[415,421|416,420]="done" )[421,422] ;[422,423] }[424,425] function[426,434] name[435,436] ([436,437] name[437,442] )[442,443] {[444,445] name[447,454] .[454,455] name[455,458] ([458,459] typeof[459,465] name[466,471] )[471,472] ;[472,473] }[474,475] end=476
```

## parses: tree

```
Program[0,476] sourceType="module"
  body[0]: ExpressionStatement[0,121]
    expression: CallExpression[0,120]
      callee: Identifier[0,1] name="f"
      arguments: ArrowFunctionExpression[2,119]
        body: BlockStatement[8,119]
          body[0]: FunctionDeclaration[11,43]
            id: Identifier[20,25] name="first"
            body: BlockStatement[28,43]
              body: ExpressionStatement[32,40]
                expression: CallExpression[32,39]
                  callee: Identifier[32,33] name="g"
                  arguments: Identifier[34,38] name="last"
          body[1]: FunctionDeclaration[45,83]
            id: Identifier[54,60] name="middle"
            body: BlockStatement[63,83]
              body: ExpressionStatement[67,80]
                expression: CallExpression[67,79]
                  callee: Identifier[67,72] name="first"
                  arguments: Identifier[73,78] name="first"
          body[2]: FunctionDeclaration[85,117]
            id: Identifier[94,98] name="last"
            body: BlockStatement[101,117]
              body: ExpressionStatement[105,114]
                expression: CallExpression[105,113]
                  callee: Identifier[105,111] name="middle"
  body[1]: VariableDeclaration[122,318] kind="var"
    declarations: VariableDeclarator[126,317]
      id: Identifier[126,133] name="modules"
      init: ObjectExpression[136,317]
        properties: Property[139,315] method kind="init"
          key: Literal[139,140] value=0 raw="0"
          value: FunctionExpression[140,315]
            body: BlockStatement[143,315]
              body[0]: FunctionDeclaration[147,205] async
                id: Identifier[162,166] name="save"
                body: BlockStatement[169,205]
                  body: IfStatement[174,201]
                    test: Identifier[178,183] name="valid"
                    consequent: ExpressionStatement[185,201]
                      expression: AwaitExpression[185,200]
                        argument: CallExpression[191,200]
                          callee: Identifier[191,198] name="confirm"
              body[1]: FunctionDeclaration[208,263] async
                id: Identifier[223,230] name="confirm"
                body: BlockStatement[233,263]
                  body: IfStatement[238,259]
                    test: Identifier[242,244] name="ok"
                    consequent: ExpressionStatement[246,259]
                      expression: AwaitExpression[246,258]
                        argument: CallExpression[252,258]
                          callee: Identifier[252,256] name="save"
              body[2]: FunctionDeclaration[266,312] async
                id: Identifier[281,287] name="unused"
                body: BlockStatement[290,312]
                  body: ExpressionStatement[295,308]
                    expression: AwaitExpression[295,307]
                      argument: CallExpression[301,307]
                        callee: Identifier[301,305] name="save"
  body[2]: FunctionDeclaration[319,356]
    id: Identifier[328,332] name="load"
    params: Identifier[333,335] name="id"
    body: BlockStatement[337,356]
      body: ExpressionStatement[340,354]
        expression: CallExpression[340,353]
          callee: MemberExpression[340,351] computed
            object: Identifier[340,347] name="modules"
            property: Identifier[348,350] name="id"
  body[3]: ExpressionStatement[357,365]
    expression: CallExpression[357,364]
      callee: Identifier[357,361] name="load"
      arguments: Literal[362,363] value=0 raw="0"
  body[4]: FunctionDeclaration[366,425]
    id: Identifier[375,376] name="f"
    params: Identifier[377,385] name="callback"
    body: BlockStatement[387,425]
      body[0]: ExpressionStatement[390,401]
        expression: CallExpression[390,400]
          callee: Identifier[390,398] name="callback"
      body[1]: ExpressionStatement[403,423]
        expression: CallExpression[403,422]
          callee: MemberExpression[403,414]
            object: Identifier[403,410] name="console"
            property: Identifier[411,414] name="log"
          arguments: Literal[415,421] value="done" raw="\"done\""
  body[5]: FunctionDeclaration[426,475]
    id: Identifier[435,436] name="g"
    params: Identifier[437,442] name="value"
    body: BlockStatement[444,475]
      body: ExpressionStatement[447,473]
        expression: CallExpression[447,472]
          callee: MemberExpression[447,458]
            object: Identifier[447,454] name="console"
            property: Identifier[455,458] name="log"
          arguments: UnaryExpression[459,471] prefix operator="typeof"
            argument: Identifier[466,471] name="value"
```

## prints {"mode":"beautify"}: code

```
f(
  () => {
    function first() {
      g(last);
    }
    function middle() {
      first(first);
    }
    function last() {
      middle();
    }
  }
);
var modules =
  {
    0() {
      async function save() {
        if (valid) await confirm();
      }
      async function confirm() {
        if (ok) await save();
      }
      async function unused() {
        await save();
      }
    }
  };
function load(id) {
  modules[id]();
}
load(0);
function f(callback) {
  callback();
  console.log("done");
}
function g(value) {
  console.log(typeof value);
}
```

## prints {"mode":"minify"}: code

```
f(()=>{function first(){g(last)}function middle(){first(first)}function last(){middle()}});var modules={0(){async function save(){if(valid)await confirm()}async function confirm(){if(ok)await save()}async function unused(){await save()}}};function load(id){modules[id]()}load(0);function f(callback){callback();console.log("done")}function g(value){console.log(typeof value)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
f(()=>{});var modules={0(){}};function load(n){modules[n]()}load(0);function f(n){n(),console.log("done")}function g(n){console.log(typeof n)}
```

## prints {"mode":"copy"}: code

```
f(() => {
	function first() {
		g(last);
	}
	function middle() {
		first(first);
	}
	function last() {
		middle();
	}
});
var modules = {
	0() {
		async function save() {
			if (valid) await confirm();
		}
		async function confirm() {
			if (ok) await save();
		}
		async function unused() {
			await save();
		}
	}
};
function load(id) {
	modules[id]();
}
load(0);
function f(callback) {
	callback();
	console.log("done");
}
function g(value) {
	console.log(typeof value);
}

```
