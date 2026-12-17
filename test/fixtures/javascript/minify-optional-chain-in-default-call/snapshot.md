## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,18] ,[18,19] name[20,25] =[26,27] ([28,29] ([29,30] )[30,31] =>[32,34] {[35,36] var[38,41] name[42,49] ;[49,50] return[52,58] ([59,60] name[60,67] =[68,69] name[70,75] .[75,76] name[76,83] )[83,84] ==/!=/===/!==[85,88] null[89,93] ||[94,96] name[97,104] ==/!=/===/!==[105,108] void[109,113] num[114,115] ?[118,119] void[120,124] num[125,126] :[129,130] name[131,138] .[138,139] name[139,143] ([143,144] )[144,145] ;[145,146] }[147,148] )[148,149] ([149,150] )[150,151] )[151,152] {[153,154] name[156,163] .[163,164] name[164,167] ([167,168] name[168,173] )[173,174] ;[174,175] }[176,177] function[179,187] name[188,192] ([192,193] name[193,200] )[200,201] {[202,203] return[205,211] {[212,213] name[216,219] name[220,227] ([227,228] )[228,229] {[230,231] name[235,242] .[242,243] name[243,246] ([246,247] string[247,256|248,255]="current" )[256,257] ;[257,258] return[262,268] name[269,276] ;[276,277] }[280,281] }[283,284] ;[284,285] }[286,287] name[289,292] ([292,293] name[293,297] ([297,298] null[298,302] )[302,303] )[303,304] ;[304,305] name[306,309] ([309,310] name[310,314] ([314,315] name[315,324] )[324,325] )[325,326] ;[326,327] const[328,333] name[334,342] =[343,344] {[345,346] name[348,352] ([352,353] )[353,354] {[355,356] name[359,366] .[366,367] name[367,370] ([370,371] this[371,375] ==/!=/===/!==[376,379] name[380,388] )[388,389] ;[389,390] return[393,399] num[400,401] ;[401,402] }[404,405] }[406,407] ;[407,408] name[409,412] ([412,413] name[413,417] ([417,418] name[418,426] )[426,427] )[427,428] ;[428,429] name[430,433] ([433,434] name[434,438] ([438,439] null[439,443] )[443,444] ,[444,445] num[446,447] )[447,448] ;[448,449] function[451,459] name[460,464] ([464,465] name[465,470] )[470,471] {[472,473] name[475,478] name[479,484] ;[484,485] return[487,493] ([494,495] ([495,496] )[496,497] =>[498,500] {[501,502] var[505,508] name[509,516] ;[516,517] return[520,526] ([527,528] name[528,535] =[536,537] name[538,543] .[543,544] name[544,551] )[551,552] ==/!=/===/!==[553,556] null[557,561] ||[562,564] name[565,572] ==/!=/===/!==[573,576] void[577,581] num[582,583] ?[587,588] void[589,593] num[594,595] :[599,600] name[601,608] .[608,609] name[609,613] ([613,614] name[614,619] =[620,621] name[622,629] )[629,630] ;[630,631] }[633,634] )[634,635] ([635,636] )[636,637] ;[637,638] }[639,640] name[641,648] .[648,649] name[649,652] ([652,653] name[653,657] ([657,658] name[658,662] ([662,663] {[663,664] name[665,669] ([669,670] name[670,675] )[675,676] {[677,678] return[679,685] this[686,690] ==/!=/===/!==[691,694] name[695,700] ;[700,701] }[702,703] }[704,705] )[705,706] )[706,707] )[707,708] ;[708,709] end=710
```

## parses: tree

```
Program[0,710] sourceType="module"
  body[0]: FunctionDeclaration[0,177]
    id: Identifier[9,12] name="use"
    params[0]: Identifier[13,18] name="input"
    params[1]: AssignmentPattern[20,151]
      left: Identifier[20,25] name="value"
      right: CallExpression[28,151]
        callee: ArrowFunctionExpression[29,148]
          body: BlockStatement[35,148]
            body[0]: VariableDeclaration[38,50] kind="var"
              declarations: VariableDeclarator[42,49]
                id: Identifier[42,49] name="current"
            body[1]: ReturnStatement[52,146]
              argument: ConditionalExpression[59,145]
                test: LogicalExpression[59,115] operator="||"
                  left: BinaryExpression[59,93] operator="==="
                    left: AssignmentExpression[60,83] operator="="
                      left: Identifier[60,67] name="current"
                      right: MemberExpression[70,83]
                        object: Identifier[70,75] name="input"
                        property: Identifier[76,83] name="current"
                    right: Literal[89,93] raw="null"
                  right: BinaryExpression[97,115] operator="==="
                    left: Identifier[97,104] name="current"
                    right: UnaryExpression[109,115] prefix operator="void"
                      argument: Literal[114,115] value=0 raw="0"
                consequent: UnaryExpression[120,126] prefix operator="void"
                  argument: Literal[125,126] value=0 raw="0"
                alternate: CallExpression[131,145]
                  callee: MemberExpression[131,143]
                    object: Identifier[131,138] name="current"
                    property: Identifier[139,143] name="read"
    body: BlockStatement[153,177]
      body: ExpressionStatement[156,175]
        expression: CallExpression[156,174]
          callee: MemberExpression[156,167]
            object: Identifier[156,163] name="console"
            property: Identifier[164,167] name="log"
          arguments: Identifier[168,173] name="value"
  body[1]: FunctionDeclaration[179,287]
    id: Identifier[188,192] name="make"
    params: Identifier[193,200] name="current"
    body: BlockStatement[202,287]
      body: ReturnStatement[205,285]
        argument: ObjectExpression[212,284]
          properties: Property[216,281] kind="get"
            key: Identifier[220,227] name="current"
            value: FunctionExpression[227,281]
              body: BlockStatement[230,281]
                body[0]: ExpressionStatement[235,258]
                  expression: CallExpression[235,257]
                    callee: MemberExpression[235,246]
                      object: Identifier[235,242] name="console"
                      property: Identifier[243,246] name="log"
                    arguments: Literal[247,256] value="current" raw="\"current\""
                body[1]: ReturnStatement[262,277]
                  argument: Identifier[269,276] name="current"
  body[2]: ExpressionStatement[289,305]
    expression: CallExpression[289,304]
      callee: Identifier[289,292] name="use"
      arguments: CallExpression[293,303]
        callee: Identifier[293,297] name="make"
        arguments: Literal[298,302] raw="null"
  body[3]: ExpressionStatement[306,327]
    expression: CallExpression[306,326]
      callee: Identifier[306,309] name="use"
      arguments: CallExpression[310,325]
        callee: Identifier[310,314] name="make"
        arguments: Identifier[315,324] name="undefined"
  body[4]: VariableDeclaration[328,408] kind="const"
    declarations: VariableDeclarator[334,407]
      id: Identifier[334,342] name="receiver"
      init: ObjectExpression[345,407]
        properties: Property[348,405] method kind="init"
          key: Identifier[348,352] name="read"
          value: FunctionExpression[352,405]
            body: BlockStatement[355,405]
              body[0]: ExpressionStatement[359,390]
                expression: CallExpression[359,389]
                  callee: MemberExpression[359,370]
                    object: Identifier[359,366] name="console"
                    property: Identifier[367,370] name="log"
                  arguments: BinaryExpression[371,388] operator="==="
                    left: ThisExpression[371,375]
                    right: Identifier[380,388] name="receiver"
              body[1]: ReturnStatement[393,402]
                argument: Literal[400,401] value=3 raw="3"
  body[5]: ExpressionStatement[409,429]
    expression: CallExpression[409,428]
      callee: Identifier[409,412] name="use"
      arguments: CallExpression[413,427]
        callee: Identifier[413,417] name="make"
        arguments: Identifier[418,426] name="receiver"
  body[6]: ExpressionStatement[430,449]
    expression: CallExpression[430,448]
      callee: Identifier[430,433] name="use"
      arguments[0]: CallExpression[434,444]
        callee: Identifier[434,438] name="make"
        arguments: Literal[439,443] raw="null"
      arguments[1]: Literal[446,447] value=4 raw="4"
  body[7]: FunctionDeclaration[451,640]
    id: Identifier[460,464] name="keep"
    params: Identifier[465,470] name="input"
    body: BlockStatement[472,640]
      body[0]: VariableDeclaration[475,485] kind="let"
        declarations: VariableDeclarator[479,484]
          id: Identifier[479,484] name="saved"
      body[1]: ReturnStatement[487,638]
        argument: CallExpression[494,637]
          callee: ArrowFunctionExpression[495,634]
            body: BlockStatement[501,634]
              body[0]: VariableDeclaration[505,517] kind="var"
                declarations: VariableDeclarator[509,516]
                  id: Identifier[509,516] name="current"
              body[1]: ReturnStatement[520,631]
                argument: ConditionalExpression[527,630]
                  test: LogicalExpression[527,583] operator="||"
                    left: BinaryExpression[527,561] operator="==="
                      left: AssignmentExpression[528,551] operator="="
                        left: Identifier[528,535] name="current"
                        right: MemberExpression[538,551]
                          object: Identifier[538,543] name="input"
                          property: Identifier[544,551] name="current"
                      right: Literal[557,561] raw="null"
                    right: BinaryExpression[565,583] operator="==="
                      left: Identifier[565,572] name="current"
                      right: UnaryExpression[577,583] prefix operator="void"
                        argument: Literal[582,583] value=0 raw="0"
                  consequent: UnaryExpression[589,595] prefix operator="void"
                    argument: Literal[594,595] value=0 raw="0"
                  alternate: CallExpression[601,630]
                    callee: MemberExpression[601,613]
                      object: Identifier[601,608] name="current"
                      property: Identifier[609,613] name="read"
                    arguments: AssignmentExpression[614,629] operator="="
                      left: Identifier[614,619] name="saved"
                      right: Identifier[622,629] name="current"
  body[8]: ExpressionStatement[641,709]
    expression: CallExpression[641,708]
      callee: MemberExpression[641,652]
        object: Identifier[641,648] name="console"
        property: Identifier[649,652] name="log"
      arguments: CallExpression[653,707]
        callee: Identifier[653,657] name="keep"
        arguments: CallExpression[658,706]
          callee: Identifier[658,662] name="make"
          arguments: ObjectExpression[663,705]
            properties: Property[665,703] method kind="init"
              key: Identifier[665,669] name="read"
              value: FunctionExpression[669,703]
                params: Identifier[670,675] name="value"
                body: BlockStatement[677,703]
                  body: ReturnStatement[679,701]
                    argument: BinaryExpression[686,700] operator="==="
                      left: ThisExpression[686,690]
                      right: Identifier[695,700] name="value"
```

## prints {"mode":"beautify"}: code

```
function use(
  input,
  value =
    (
      () => {
        var current;
        return (current = input.current) === null ||
          current === void 0 ? void 0 : current.read();
      }
    )()
) {
  console.log(value);
}

function make(current) {
  return {
    get current() {
      console.log("current");
      return current;
    },
  };
}

use(make(null));
use(make(undefined));
const receiver = {
  read() {
    console.log(this === receiver);
    return 3;
  },
};
use(make(receiver));
use(make(null), 4);

function keep(input) {
  let saved;
  return (
    () => {
      var current;
      return (current = input.current) === null ||
        current === void 0 ? void 0 : current.read(saved = current);
    }
  )();
}
console.log(
  keep(
    make({
      read(value) {
        return this === value;
      },
    })
  )
);
```

## prints {"mode":"minify"}: code

```
function use(input,value=(()=>{var current;return(current=input.current)===null||current===void 0?void 0:current.read()})()){console.log(value)}function make(current){return{get current(){console.log("current");return current}}}use(make(null));use(make(undefined));const receiver={read(){console.log(this===receiver);return 3}};use(make(receiver));use(make(null),4);function keep(input){let saved;return(()=>{var current;return(current=input.current)===null||current===void 0?void 0:current.read(saved=current)})()}console.log(keep(make({read(value){return this===value}})));
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function use(input,value=(input.current?.read())){console.log(value)}function make(current){return{get current(){return console.log(`current`),current}}}use(make(null)),use(make(void 0));const receiver={read(){return console.log(this===receiver),3}};use(make(receiver)),use(make(null),4);function keep(input){return(()=>{var current;return(current=input.current)?.read(current)})()}console.log(keep(make({read(value){return this===value}})));
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020}: code

```
function use(e,r=(e.current?.read())){console.log(r)}function make(e){return{get current(){return console.log(`current`),e}}}use(make(null)),use(make(void 0));const receiver={read(){return console.log(this===receiver),3}};use(make(receiver)),use(make(null),4);function keep(e){return(()=>{var n;return(n=e.current)?.read(n)})()}console.log(keep(make({read(e){return this===e}})));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"ecma":2020}: code

```
function use(input,value=(input.current?.read())){console.log(value)}function make(current){return{get current(){return console.log(`current`),current}}}use(make(null)),use(make(void 0));let receiver={read(){return console.log(this===receiver),3}};use(make(receiver)),use(make(null),4),console.log(function(input){return(()=>{var current;return(current=input.current)?.read(current)})()}(make({read(value){return this===value}})));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true},"ecma":2020}: code

```
function n(n,r=(n.current?.read())){console.log(r)}function r(n){return{get current(){return console.log(`current`),n}}}n(r(null)),n(r(void 0));let e={read(){return console.log(this===e),3}};n(r(e)),n(r(null),4),console.log(function(n){return(()=>{var e;return(e=n.current)?.read(e)})()}(r({read(n){return this===n}})));
```

## prints {"mode":"copy"}: code

```
function use(input, value = (() => {
	var current;
	return (current = input.current) === null || current === void 0
		? void 0
		: current.read();
})()) {
	console.log(value);
}

function make(current) {
	return {
		get current() {
			console.log("current");
			return current;
		}
	};
}

use(make(null));
use(make(undefined));
const receiver = {
	read() {
		console.log(this === receiver);
		return 3;
	}
};
use(make(receiver));
use(make(null), 4);

function keep(input) {
	let saved;
	return (() => {
		var current;
		return (current = input.current) === null || current === void 0
			? void 0
			: current.read(saved = current);
	})();
}
console.log(keep(make({ read(value) { return this === value; } })));

```
