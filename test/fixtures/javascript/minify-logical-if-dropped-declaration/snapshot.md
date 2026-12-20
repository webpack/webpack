## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] name[27,34] )[34,35] {[36,37] var[39,42] name[43,48] =[49,50] name[51,58] ;[58,59] if[61,63] ([64,65] name[65,70] )[70,71] var[72,75] name[76,82] =[83,84] name[85,90] ([90,91] string[91,96|92,95]="ran" )[96,97] ;[97,98] }[99,100] function[101,109] name[110,114] ([114,115] name[115,122] )[122,123] {[124,125] if[127,129] ([130,131] name[131,138] )[138,139] var[140,143] name[144,149] =[150,151] ([152,153] name[153,160] ([160,161] string[161,164|162,163]="a" )[164,165] ,[165,166] name[167,174] ([174,175] string[175,178|176,177]="b" )[178,179] )[179,180] ;[180,181] }[182,183] function[184,192] name[193,197] ([197,198] name[198,199] )[199,200] {[201,202] name[204,207] .[207,208] name[208,212] ([212,213] name[213,214] )[214,215] ;[215,216] return[218,224] name[225,226] ;[226,227] }[228,229] name[230,233] ([233,234] name[234,238] )[238,239] ;[239,240] name[241,244] ([244,245] num[245,246] )[246,247] ;[247,248] name[249,253] ([253,254] name[254,258] )[258,259] ;[259,260] name[261,265] ([265,266] null[266,270] )[270,271] ;[271,272] name[273,280] .[280,281] name[281,284] ([284,285] name[285,288] .[288,289] name[289,293] ([293,294] )[294,295] )[295,296] ;[296,297] end=298
```

## parses: tree

```
Program[0,298] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,100]
    id: Identifier[23,26] name="run"
    params: Identifier[27,34] name="runtime"
    body: BlockStatement[36,100]
      body[0]: VariableDeclaration[39,59] kind="var"
        declarations: VariableDeclarator[43,58]
          id: Identifier[43,48] name="value"
          init: Identifier[51,58] name="runtime"
      body[1]: IfStatement[61,98]
        test: Identifier[65,70] name="value"
        consequent: VariableDeclaration[72,98] kind="var"
          declarations: VariableDeclarator[76,97]
            id: Identifier[76,82] name="result"
            init: CallExpression[85,97]
              callee: Identifier[85,90] name="value"
              arguments: Literal[91,96] value="ran" raw="\"ran\""
  body[2]: FunctionDeclaration[101,183]
    id: Identifier[110,114] name="pair"
    params: Identifier[115,122] name="runtime"
    body: BlockStatement[124,183]
      body: IfStatement[127,181]
        test: Identifier[131,138] name="runtime"
        consequent: VariableDeclaration[140,181] kind="var"
          declarations: VariableDeclarator[144,180]
            id: Identifier[144,149] name="first"
            init: SequenceExpression[153,179]
              expressions[0]: CallExpression[153,165]
                callee: Identifier[153,160] name="runtime"
                arguments: Literal[161,164] value="a" raw="\"a\""
              expressions[1]: CallExpression[167,179]
                callee: Identifier[167,174] name="runtime"
                arguments: Literal[175,178] value="b" raw="\"b\""
  body[3]: FunctionDeclaration[184,229]
    id: Identifier[193,197] name="push"
    params: Identifier[198,199] name="v"
    body: BlockStatement[201,229]
      body[0]: ExpressionStatement[204,216]
        expression: CallExpression[204,215]
          callee: MemberExpression[204,212]
            object: Identifier[204,207] name="log"
            property: Identifier[208,212] name="push"
          arguments: Identifier[213,214] name="v"
      body[1]: ReturnStatement[218,227]
        argument: Identifier[225,226] name="v"
  body[4]: ExpressionStatement[230,240]
    expression: CallExpression[230,239]
      callee: Identifier[230,233] name="run"
      arguments: Identifier[234,238] name="push"
  body[5]: ExpressionStatement[241,248]
    expression: CallExpression[241,247]
      callee: Identifier[241,244] name="run"
      arguments: Literal[245,246] value=0 raw="0"
  body[6]: ExpressionStatement[249,260]
    expression: CallExpression[249,259]
      callee: Identifier[249,253] name="pair"
      arguments: Identifier[254,258] name="push"
  body[7]: ExpressionStatement[261,272]
    expression: CallExpression[261,271]
      callee: Identifier[261,265] name="pair"
      arguments: Literal[266,270] raw="null"
  body[8]: ExpressionStatement[273,297]
    expression: CallExpression[273,296]
      callee: MemberExpression[273,284]
        object: Identifier[273,280] name="console"
        property: Identifier[281,284] name="log"
      arguments: CallExpression[285,295]
        callee: MemberExpression[285,293]
          object: Identifier[285,288] name="log"
          property: Identifier[289,293] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function run(runtime) {
  var value = runtime;
  if (value) var result = value("ran");
}
function pair(runtime) {
  if (runtime) var first = (runtime("a"), runtime("b"));
}
function push(v) {
  log.push(v);
  return v;
}
run(push);
run(0);
pair(push);
pair(null);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function run(runtime){var value=runtime;if(value)var result=value("ran")}function pair(runtime){if(runtime)var first=(runtime("a"),runtime("b"))}function push(v){log.push(v);return v}run(push);run(0);pair(push);pair(null);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function run(runtime){runtime&&runtime("ran")}function pair(runtime){if(runtime)runtime("a"),runtime("b")}function push(v){return log.push(v),v}run(push),run(0),pair(push),pair(null),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function run(runtime){runtime&&runtime(`ran`)}function pair(runtime){if(runtime)runtime(`a`),runtime(`b`)}function push(v){return log.push(v),v}run(push),run(0),pair(push),pair(null),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function run(runtime) {
	var value = runtime;
	if (value) var result = value("ran");
}
function pair(runtime) {
	if (runtime) var first = (runtime("a"), runtime("b"));
}
function push(v) {
	log.push(v);
	return v;
}
run(push);
run(0);
pair(push);
pair(null);
console.log(log.join());

```
