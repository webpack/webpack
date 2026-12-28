## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,21] ,[21,22] name[23,27] )[27,28] {[29,30] var[32,35] name[36,42] =[43,44] name[45,52] .[52,53] name[53,58] ([58,59] )[59,60] ;[60,61] if[63,65] ([66,67] false[67,72] )[72,73] name[74,81] .[81,82] name[82,85] ([85,86] string[86,93|87,92]="never" )[93,94] ;[94,95] return[97,103] name[104,108] ([108,109] name[109,115] )[115,116] ;[116,117] }[118,119] const[120,125] name[126,132] =[133,134] {[135,136] name[138,141] name[142,146] ([146,147] )[147,148] {[149,150] name[153,160] .[160,161] name[161,164] ([164,165] string[165,173|166,172]="lookup" )[173,174] ;[174,175] return[178,184] function[185,193] ([194,195] name[195,201] )[201,202] {[203,204] string[208,220|209,219]="use strict" ;[220,221] name[225,232] .[232,233] name[233,236] ([236,237] this[237,241] ==/!=/===/!==[242,245] name[246,255] ,[255,256] name[257,263] )[263,264] ;[264,265] return[269,275] num[276,277] ;[277,278] }[281,282] ;[282,283] }[285,286] }[287,288] ;[288,289] name[290,297] .[297,298] name[298,301] ([301,302] name[302,306] ([306,307] [[307,308] num[308,309] ][309,310] ,[310,311] name[312,318] .[318,319] name[319,323] )[323,324] )[324,325] ;[325,326] function[327,335] name[336,343] ([343,344] name[344,350] )[350,351] {[352,353] name[355,362] .[362,363] name[363,366] ([366,367] name[367,373] )[373,374] ;[374,375] }[376,377] name[378,385] .[385,386] name[386,389] ([389,390] name[390,397] ([397,398] [[398,399] num[399,400] ][400,401] )[401,402] )[402,403] ;[403,404] function[405,413] name[414,418] ([418,419] name[419,425] )[425,426] {[427,428] return[430,436] name[437,443] ;[443,444] }[445,446] function[447,455] name[456,463] ([463,464] name[464,470] )[470,471] {[472,473] return[475,481] name[482,486] ([486,487] name[487,493] )[493,494] ;[494,495] }[496,497] name[498,505] .[505,506] name[506,509] ([509,510] name[510,517] ([517,518] name[518,524] =>[525,527] name[528,534] +/-[535,536] num[537,538] )[538,539] .[539,540] name[540,544] ([544,545] null[545,549] ,[549,550] num[551,552] )[552,553] )[553,554] ;[554,555] name[556,559] name[560,565] =[566,567] num[568,569] ;[569,570] ([571,572] function[572,580] ([581,582] name[582,588] )[588,589] {[590,591] name[593,600] .[600,601] name[601,604] ([604,605] name[605,611] ,[611,612] name[613,619] )[619,620] ;[620,621] }[622,623] )[623,624] ([624,625] ++/--[625,627] name[627,632] )[632,633] ;[633,634] name[635,642] .[642,643] name[643,646] ([646,647] name[647,652] )[652,653] ;[653,654] end=655
```

## parses: tree

```
Program[0,655] sourceType="module"
  body[0]: FunctionDeclaration[0,119]
    id: Identifier[9,13] name="read"
    params[0]: Identifier[14,21] name="objects"
    params[1]: Identifier[23,27] name="show"
    body: BlockStatement[29,119]
      body[0]: VariableDeclaration[32,61] kind="var"
        declarations: VariableDeclarator[36,60]
          id: Identifier[36,42] name="output"
          init: CallExpression[45,60]
            callee: MemberExpression[45,58]
              object: Identifier[45,52] name="objects"
              property: Identifier[53,58] name="shift"
      body[1]: IfStatement[63,95]
        test: Literal[67,72] value=false raw="false"
        consequent: ExpressionStatement[74,95]
          expression: CallExpression[74,94]
            callee: MemberExpression[74,85]
              object: Identifier[74,81] name="console"
              property: Identifier[82,85] name="log"
            arguments: Literal[86,93] value="never" raw="\"never\""
      body[2]: ReturnStatement[97,117]
        argument: CallExpression[104,116]
          callee: Identifier[104,108] name="show"
          arguments: Identifier[109,115] name="output"
  body[1]: VariableDeclaration[120,289] kind="const"
    declarations: VariableDeclarator[126,288]
      id: Identifier[126,132] name="object"
      init: ObjectExpression[135,288]
        properties: Property[138,286] kind="get"
          key: Identifier[142,146] name="show"
          value: FunctionExpression[146,286]
            body: BlockStatement[149,286]
              body[0]: ExpressionStatement[153,175]
                expression: CallExpression[153,174]
                  callee: MemberExpression[153,164]
                    object: Identifier[153,160] name="console"
                    property: Identifier[161,164] name="log"
                  arguments: Literal[165,173] value="lookup" raw="\"lookup\""
              body[1]: ReturnStatement[178,283]
                argument: FunctionExpression[185,282]
                  params: Identifier[195,201] name="output"
                  body: BlockStatement[203,282]
                    body[0]: ExpressionStatement[208,221] directive="use strict"
                      expression: Literal[208,220] value="use strict" raw="\"use strict\""
                    body[1]: ExpressionStatement[225,265]
                      expression: CallExpression[225,264]
                        callee: MemberExpression[225,236]
                          object: Identifier[225,232] name="console"
                          property: Identifier[233,236] name="log"
                        arguments[0]: BinaryExpression[237,255] operator="==="
                          left: ThisExpression[237,241]
                          right: Identifier[246,255] name="undefined"
                        arguments[1]: Identifier[257,263] name="output"
                    body[2]: ReturnStatement[269,278]
                      argument: Literal[276,277] value=9 raw="9"
  body[2]: ExpressionStatement[290,326]
    expression: CallExpression[290,325]
      callee: MemberExpression[290,301]
        object: Identifier[290,297] name="console"
        property: Identifier[298,301] name="log"
      arguments: CallExpression[302,324]
        callee: Identifier[302,306] name="read"
        arguments[0]: ArrayExpression[307,310]
          elements: Literal[308,309] value=3 raw="3"
        arguments[1]: MemberExpression[312,323]
          object: Identifier[312,318] name="object"
          property: Identifier[319,323] name="show"
  body[3]: FunctionDeclaration[327,377]
    id: Identifier[336,343] name="discard"
    params: Identifier[344,350] name="output"
    body: BlockStatement[352,377]
      body: ExpressionStatement[355,375]
        expression: CallExpression[355,374]
          callee: MemberExpression[355,366]
            object: Identifier[355,362] name="console"
            property: Identifier[363,366] name="log"
          arguments: Identifier[367,373] name="output"
  body[4]: ExpressionStatement[378,404]
    expression: CallExpression[378,403]
      callee: MemberExpression[378,389]
        object: Identifier[378,385] name="console"
        property: Identifier[386,389] name="log"
      arguments: CallExpression[390,402]
        callee: Identifier[390,397] name="discard"
        arguments: ArrayExpression[398,401]
          elements: Literal[399,400] value=1 raw="1"
  body[5]: FunctionDeclaration[405,446]
    id: Identifier[414,418] name="pass"
    params: Identifier[419,425] name="output"
    body: BlockStatement[427,446]
      body: ReturnStatement[430,444]
        argument: Identifier[437,443] name="output"
  body[6]: FunctionDeclaration[447,497]
    id: Identifier[456,463] name="forward"
    params: Identifier[464,470] name="output"
    body: BlockStatement[472,497]
      body: ReturnStatement[475,495]
        argument: CallExpression[482,494]
          callee: Identifier[482,486] name="pass"
          arguments: Identifier[487,493] name="output"
  body[7]: ExpressionStatement[498,555]
    expression: CallExpression[498,554]
      callee: MemberExpression[498,509]
        object: Identifier[498,505] name="console"
        property: Identifier[506,509] name="log"
      arguments: CallExpression[510,553]
        callee: MemberExpression[510,544]
          object: CallExpression[510,539]
            callee: Identifier[510,517] name="forward"
            arguments: ArrowFunctionExpression[518,538] expression
              params: Identifier[518,524] name="output"
              body: BinaryExpression[528,538] operator="+"
                left: Identifier[528,534] name="output"
                right: Literal[537,538] value=1 raw="1"
          property: Identifier[540,544] name="call"
        arguments[0]: Literal[545,549] raw="null"
        arguments[1]: Literal[551,552] value=4 raw="4"
  body[8]: VariableDeclaration[556,570] kind="let"
    declarations: VariableDeclarator[560,569]
      id: Identifier[560,565] name="count"
      init: Literal[568,569] value=0 raw="0"
  body[9]: ExpressionStatement[571,634]
    expression: CallExpression[571,633]
      callee: FunctionExpression[572,623]
        params: Identifier[582,588] name="output"
        body: BlockStatement[590,623]
          body: ExpressionStatement[593,621]
            expression: CallExpression[593,620]
              callee: MemberExpression[593,604]
                object: Identifier[593,600] name="console"
                property: Identifier[601,604] name="log"
              arguments[0]: Identifier[605,611] name="output"
              arguments[1]: Identifier[613,619] name="output"
      arguments: UpdateExpression[625,632] prefix operator="++"
        argument: Identifier[627,632] name="count"
  body[10]: ExpressionStatement[635,654]
    expression: CallExpression[635,653]
      callee: MemberExpression[635,646]
        object: Identifier[635,642] name="console"
        property: Identifier[643,646] name="log"
      arguments: Identifier[647,652] name="count"
```

## prints {"mode":"beautify"}: code

```
function read(objects, show) {
  var output = objects.shift();
  if (false) console.log("never");
  return show(output);
}
const object = {
  get show() {
    console.log("lookup");
    return function (output) {
      "use strict";
      console.log(this === undefined, output);
      return 9;
    };
  },
};
console.log(read([3], object.show));
function discard(output) {
  console.log(output);
}
console.log(discard([1]));
function pass(output) {
  return output;
}
function forward(output) {
  return pass(output);
}
console.log(forward((output) => output + 1).call(null, 4));
let count = 0;
(
  function (output) {
    console.log(output, output);
  }
)(++count);
console.log(count);
```

## prints {"mode":"minify"}: code

```
function read(objects,show){var output=objects.shift();if(false)console.log("never");return show(output)}const object={get show(){console.log("lookup");return function(output){"use strict";console.log(this===undefined,output);return 9}}};console.log(read([3],object.show));function discard(output){console.log(output)}console.log(discard([1]));function pass(output){return output}function forward(output){return pass(output)}console.log(forward(output=>output+1).call(null,4));let count=0;(function(output){console.log(output,output)})(++count);console.log(count);
```

## prints {"mode":"minify","compress":{"toplevel":true}}: code

```
console.log((0,{get show(){return console.log("lookup"),function(o){"use strict";return console.log(this===void 0,o),9}}}.show)([3].shift())),console.log(void console.log([1])),console.log((o=>o+1).call(null,4));let count=0;!function(o){console.log(o,o)}(++count),console.log(count);
```

## prints {"mode":"copy"}: code

```
function read(objects, show) {
	var output = objects.shift();
	if (false) console.log("never");
	return show(output);
}
const object = {
	get show() {
		console.log("lookup");
		return function (output) {
			"use strict";
			console.log(this === undefined, output);
			return 9;
		};
	}
};
console.log(read([3], object.show));
function discard(output) {
	console.log(output);
}
console.log(discard([1]));
function pass(output) {
	return output;
}
function forward(output) {
	return pass(output);
}
console.log(forward(output => output + 1).call(null, 4));
let count = 0;
(function (output) {
	console.log(output, output);
})(++count);
console.log(count);

```
