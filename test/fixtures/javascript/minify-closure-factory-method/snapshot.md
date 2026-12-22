## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,23] )[23,24] {[25,26] var[28,31] name[32,37] =[38,39] [[40,41] num[41,42] ][42,43] .[43,44] name[44,47] ([47,48] )[48,49] ;[49,50] return[52,58] function[59,67] name[68,74] ([74,75] )[75,76] {[77,78] return[81,87] name[88,94] ([94,95] name[95,100] ,[100,101] this[102,106] .[106,107] name[107,108] )[108,109] ;[109,110] }[112,113] ;[113,114] }[115,116] var[117,120] name[121,124] =[125,126] ([127,128] function[128,136] ([137,138] name[138,144] )[144,145] {[146,147] name[149,156] .[156,157] name[157,160] ([160,161] name[161,164] .[164,165] name[165,171] )[171,172] ;[172,173] var[175,178] name[179,186] =[187,188] name[189,196] ([196,197] name[197,200] )[200,201] ;[201,202] function[204,212] name[213,216] ([216,217] name[217,221] ,[221,222] name[223,228] )[228,229] {[230,231] return[234,240] name[241,245] +/-[246,247] name[248,253] +/-[254,255] name[256,262] ;[262,263] }[265,266] return[268,274] name[275,282] ;[282,283] }[284,285] )[285,286] ([286,287] num[287,288] )[288,289] ;[289,290] name[291,298] .[298,299] name[299,302] ([302,303] name[303,306] .[306,307] name[307,311] ([311,312] {[312,313] name[314,315] :[315,316] num[317,318] }[319,320] )[320,321] ,[321,322] name[323,326] .[326,327] name[327,331] ([331,332] {[332,333] name[334,335] :[335,336] num[337,338] }[339,340] )[340,341] )[341,342] ;[342,343] end=344
```

## parses: tree

```
Program[0,344] sourceType="module"
  body[0]: FunctionDeclaration[0,116]
    id: Identifier[9,16] name="factory"
    params: Identifier[17,23] name="Target"
    body: BlockStatement[25,116]
      body[0]: VariableDeclaration[28,50] kind="var"
        declarations: VariableDeclarator[32,49]
          id: Identifier[32,37] name="saved"
          init: CallExpression[40,49]
            callee: MemberExpression[40,47]
              object: ArrayExpression[40,43]
                elements: Literal[41,42] value=3 raw="3"
              property: Identifier[44,47] name="pop"
      body[1]: ReturnStatement[52,114]
        argument: FunctionExpression[59,113]
          id: Identifier[68,74] name="invoke"
          body: BlockStatement[77,113]
            body: ReturnStatement[81,110]
              argument: CallExpression[88,109]
                callee: Identifier[88,94] name="Target"
                arguments[0]: Identifier[95,100] name="saved"
                arguments[1]: MemberExpression[102,108]
                  object: ThisExpression[102,106]
                  property: Identifier[107,108] name="x"
  body[1]: VariableDeclaration[117,290] kind="var"
    declarations: VariableDeclarator[121,289]
      id: Identifier[121,124] name="run"
      init: CallExpression[127,289]
        callee: FunctionExpression[128,285]
          params: Identifier[138,144] name="offset"
          body: BlockStatement[146,285]
            body[0]: ExpressionStatement[149,173]
              expression: CallExpression[149,172]
                callee: MemberExpression[149,160]
                  object: Identifier[149,156] name="console"
                  property: Identifier[157,160] name="log"
                arguments: MemberExpression[161,171]
                  object: Identifier[161,164] name="add"
                  property: Identifier[165,171] name="length"
            body[1]: VariableDeclaration[175,202] kind="var"
              declarations: VariableDeclarator[179,201]
                id: Identifier[179,186] name="wrapped"
                init: CallExpression[189,201]
                  callee: Identifier[189,196] name="factory"
                  arguments: Identifier[197,200] name="add"
            body[2]: FunctionDeclaration[204,266]
              id: Identifier[213,216] name="add"
              params[0]: Identifier[217,221] name="left"
              params[1]: Identifier[223,228] name="right"
              body: BlockStatement[230,266]
                body: ReturnStatement[234,263]
                  argument: BinaryExpression[241,262] operator="+"
                    left: BinaryExpression[241,253] operator="+"
                      left: Identifier[241,245] name="left"
                      right: Identifier[248,253] name="right"
                    right: Identifier[256,262] name="offset"
            body[3]: ReturnStatement[268,283]
              argument: Identifier[275,282] name="wrapped"
        arguments: Literal[287,288] value=1 raw="1"
  body[2]: ExpressionStatement[291,343]
    expression: CallExpression[291,342]
      callee: MemberExpression[291,302]
        object: Identifier[291,298] name="console"
        property: Identifier[299,302] name="log"
      arguments[0]: CallExpression[303,321]
        callee: MemberExpression[303,311]
          object: Identifier[303,306] name="run"
          property: Identifier[307,311] name="call"
        arguments: ObjectExpression[312,320]
          properties: Property[314,318] kind="init"
            key: Identifier[314,315] name="x"
            value: Literal[317,318] value=2 raw="2"
      arguments[1]: CallExpression[323,341]
        callee: MemberExpression[323,331]
          object: Identifier[323,326] name="run"
          property: Identifier[327,331] name="call"
        arguments: ObjectExpression[332,340]
          properties: Property[334,338] kind="init"
            key: Identifier[334,335] name="x"
            value: Literal[337,338] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function factory(Target) {
  var saved = [3].pop();
  return function invoke() {
    return Target(saved, this.x);
  };
}
var run =
  function (offset) {
    console.log(add.length);
    var wrapped = factory(add);
    function add(left, right) {
      return left + right + offset;
    }
    return wrapped;
  }(1);
console.log(run.call({ x: 2 }), run.call({ x: 4 }));
```

## prints {"mode":"minify"}: code

```
function factory(Target){var saved=[3].pop();return function invoke(){return Target(saved,this.x)}}var run=function(offset){console.log(add.length);var wrapped=factory(add);function add(left,right){return left+right+offset}return wrapped}(1);console.log(run.call({x:2}),run.call({x:4}));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var run=function(){console.log(add.length);var saved,wrapped=(saved=[3].pop(),function(){return add(saved,this.x)});function add(left,right){return left+right+1}return wrapped}();console.log(run.call({x:2}),run.call({x:4}));
```

## prints {"mode":"copy"}: code

```
function factory(Target) {
	var saved = [3].pop();
	return function invoke() {
		return Target(saved, this.x);
	};
}
var run = (function (offset) {
	console.log(add.length);
	var wrapped = factory(add);
	function add(left, right) {
		return left + right + offset;
	}
	return wrapped;
})(1);
console.log(run.call({ x: 2 }), run.call({ x: 4 }));

```
