## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,23] ([23,24] name[24,25] )[25,26] {[27,28] function[30,38] name[39,40] ([40,41] )[41,42] {[43,44] }[44,45] return[47,53] function[54,62] ([63,64] )[64,65] {[66,67] name[70,71] &&[72,74] name[75,76] ([76,77] {[77,78] name[79,80] :[80,81] ([82,83] ([83,84] name[84,85] =[86,87] name[88,89] )[89,90] ,[90,91] num[92,93] )[93,94] }[95,96] )[96,97] ;[97,98] name[101,102] ||[103,105] name[106,107] ([107,108] [[108,109] ([109,110] name[110,111] =[112,113] +/-[114,115] name[115,116] )[116,117] ][117,118] )[118,119] ;[119,120] }[122,123] ;[123,124] }[125,126] name[127,130] ([130,131] num[131,132] )[132,133] ([133,134] )[134,135] ;[135,136] name[137,144] .[144,145] name[145,148] ([148,149] name[149,150] )[150,151] ;[151,152] name[153,156] ([156,157] num[157,158] )[158,159] ([159,160] )[160,161] ;[161,162] name[163,170] .[170,171] name[171,174] ([174,175] name[175,176] )[176,177] ;[177,178] end=179
```

## parses: tree

```
Program[0,179] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="c"
      init: Literal[8,9] value=5 raw="5"
  body[1]: FunctionDeclaration[11,126]
    id: Identifier[20,23] name="run"
    params: Identifier[24,25] name="k"
    body: BlockStatement[27,126]
      body[0]: FunctionDeclaration[30,45]
        id: Identifier[39,40] name="f"
        body: BlockStatement[43,45]
      body[1]: ReturnStatement[47,124]
        argument: FunctionExpression[54,123]
          body: BlockStatement[66,123]
            body[0]: ExpressionStatement[70,98]
              expression: LogicalExpression[70,97] operator="&&"
                left: Identifier[70,71] name="k"
                right: CallExpression[75,97]
                  callee: Identifier[75,76] name="f"
                  arguments: ObjectExpression[77,96]
                    properties: Property[79,94] kind="init"
                      key: Identifier[79,80] name="a"
                      value: SequenceExpression[83,93]
                        expressions[0]: AssignmentExpression[84,89] operator="="
                          left: Identifier[84,85] name="c"
                          right: Identifier[88,89] name="k"
                        expressions[1]: Literal[92,93] value=0 raw="0"
            body[1]: ExpressionStatement[101,120]
              expression: LogicalExpression[101,119] operator="||"
                left: Identifier[101,102] name="k"
                right: CallExpression[106,119]
                  callee: Identifier[106,107] name="f"
                  arguments: ArrayExpression[108,118]
                    elements: AssignmentExpression[110,116] operator="="
                      left: Identifier[110,111] name="c"
                      right: UnaryExpression[114,116] prefix operator="-"
                        argument: Identifier[115,116] name="k"
  body[2]: ExpressionStatement[127,136]
    expression: CallExpression[127,135]
      callee: CallExpression[127,133]
        callee: Identifier[127,130] name="run"
        arguments: Literal[131,132] value=0 raw="0"
  body[3]: ExpressionStatement[137,152]
    expression: CallExpression[137,151]
      callee: MemberExpression[137,148]
        object: Identifier[137,144] name="console"
        property: Identifier[145,148] name="log"
      arguments: Identifier[149,150] name="c"
  body[4]: ExpressionStatement[153,162]
    expression: CallExpression[153,161]
      callee: CallExpression[153,159]
        callee: Identifier[153,156] name="run"
        arguments: Literal[157,158] value=2 raw="2"
  body[5]: ExpressionStatement[163,178]
    expression: CallExpression[163,177]
      callee: MemberExpression[163,174]
        object: Identifier[163,170] name="console"
        property: Identifier[171,174] name="log"
      arguments: Identifier[175,176] name="c"
```

## prints {"mode":"beautify"}: code

```
var c = 5;
function run(k) {
  function f() {}
  return function () {
    k && f({ a: (c = k, 0) });
    k || f([c = -k]);
  };
}
run(0)();
console.log(c);
run(2)();
console.log(c);
```

## prints {"mode":"minify"}: code

```
var c=5;function run(k){function f(){}return function(){k&&f({a:(c=k,0)});k||f([c=-k])}}run(0)();console.log(c);run(2)();console.log(c);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var c=5;function run(k){function f(){}return function(){k&&(c=k),k||(c=-k)}}run(0)(),console.log(c),run(2)(),console.log(c);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var c=5;function run(n){function o(){}return function(){n&&(c=n),n||(c=-n)}}run(0)(),console.log(c),run(2)(),console.log(c);
```

## prints {"mode":"copy"}: code

```
var c = 5;
function run(k) {
	function f() {}
	return function () {
		k && f({ a: ((c = k), 0) });
		k || f([(c = -k)]);
	};
}
run(0)();
console.log(c);
run(2)();
console.log(c);

```
