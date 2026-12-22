## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,23] )[23,24] {[25,26] var[28,31] name[32,37] =[38,39] [[40,41] num[41,42] ][42,43] .[43,44] name[44,47] ([47,48] )[48,49] ;[49,50] return[52,58] function[59,67] name[68,74] ([74,75] )[75,76] {[77,78] return[81,87] name[88,94] ([94,95] name[95,100] ,[100,101] name[102,111] [[111,112] num[112,113] ][113,114] )[114,115] ;[115,116] }[118,119] ;[119,120] }[121,122] var[123,126] name[127,130] =[131,132] ([133,134] function[134,142] ([143,144] name[144,150] )[150,151] {[152,153] name[155,162] .[162,163] name[163,166] ([166,167] name[167,170] .[170,171] name[171,177] )[177,178] ;[178,179] var[181,184] name[185,192] =[193,194] name[195,202] ([202,203] name[203,206] )[206,207] ;[207,208] function[210,218] name[219,222] ([222,223] name[223,227] ,[227,228] name[229,234] )[234,235] {[236,237] return[240,246] name[247,251] +/-[252,253] name[254,259] +/-[260,261] name[262,268] ;[268,269] }[271,272] return[274,280] name[281,288] ;[288,289] }[290,291] )[291,292] ([292,293] num[293,294] )[294,295] ;[295,296] name[297,304] .[304,305] name[305,308] ([308,309] name[309,312] ([312,313] num[313,314] )[314,315] ,[315,316] name[317,320] ([320,321] num[321,322] )[322,323] )[323,324] ;[324,325] end=326
```

## parses: tree

```
Program[0,326] sourceType="module"
  body[0]: FunctionDeclaration[0,122]
    id: Identifier[9,16] name="factory"
    params: Identifier[17,23] name="Target"
    body: BlockStatement[25,122]
      body[0]: VariableDeclaration[28,50] kind="var"
        declarations: VariableDeclarator[32,49]
          id: Identifier[32,37] name="saved"
          init: CallExpression[40,49]
            callee: MemberExpression[40,47]
              object: ArrayExpression[40,43]
                elements: Literal[41,42] value=3 raw="3"
              property: Identifier[44,47] name="pop"
      body[1]: ReturnStatement[52,120]
        argument: FunctionExpression[59,119]
          id: Identifier[68,74] name="invoke"
          body: BlockStatement[77,119]
            body: ReturnStatement[81,116]
              argument: CallExpression[88,115]
                callee: Identifier[88,94] name="Target"
                arguments[0]: Identifier[95,100] name="saved"
                arguments[1]: MemberExpression[102,114] computed
                  object: Identifier[102,111] name="arguments"
                  property: Literal[112,113] value=0 raw="0"
  body[1]: VariableDeclaration[123,296] kind="var"
    declarations: VariableDeclarator[127,295]
      id: Identifier[127,130] name="run"
      init: CallExpression[133,295]
        callee: FunctionExpression[134,291]
          params: Identifier[144,150] name="offset"
          body: BlockStatement[152,291]
            body[0]: ExpressionStatement[155,179]
              expression: CallExpression[155,178]
                callee: MemberExpression[155,166]
                  object: Identifier[155,162] name="console"
                  property: Identifier[163,166] name="log"
                arguments: MemberExpression[167,177]
                  object: Identifier[167,170] name="add"
                  property: Identifier[171,177] name="length"
            body[1]: VariableDeclaration[181,208] kind="var"
              declarations: VariableDeclarator[185,207]
                id: Identifier[185,192] name="wrapped"
                init: CallExpression[195,207]
                  callee: Identifier[195,202] name="factory"
                  arguments: Identifier[203,206] name="add"
            body[2]: FunctionDeclaration[210,272]
              id: Identifier[219,222] name="add"
              params[0]: Identifier[223,227] name="left"
              params[1]: Identifier[229,234] name="right"
              body: BlockStatement[236,272]
                body: ReturnStatement[240,269]
                  argument: BinaryExpression[247,268] operator="+"
                    left: BinaryExpression[247,259] operator="+"
                      left: Identifier[247,251] name="left"
                      right: Identifier[254,259] name="right"
                    right: Identifier[262,268] name="offset"
            body[3]: ReturnStatement[274,289]
              argument: Identifier[281,288] name="wrapped"
        arguments: Literal[293,294] value=1 raw="1"
  body[2]: ExpressionStatement[297,325]
    expression: CallExpression[297,324]
      callee: MemberExpression[297,308]
        object: Identifier[297,304] name="console"
        property: Identifier[305,308] name="log"
      arguments[0]: CallExpression[309,315]
        callee: Identifier[309,312] name="run"
        arguments: Literal[313,314] value=2 raw="2"
      arguments[1]: CallExpression[317,323]
        callee: Identifier[317,320] name="run"
        arguments: Literal[321,322] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function factory(Target) {
  var saved = [3].pop();
  return function invoke() {
    return Target(saved, arguments[0]);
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
console.log(run(2), run(4));
```

## prints {"mode":"minify"}: code

```
function factory(Target){var saved=[3].pop();return function invoke(){return Target(saved,arguments[0])}}var run=function(offset){console.log(add.length);var wrapped=factory(add);function add(left,right){return left+right+offset}return wrapped}(1);console.log(run(2),run(4));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var run=function(){console.log(add.length);var saved,wrapped=(saved=[3].pop(),function(){return add(saved,arguments[0])});function add(left,right){return left+right+1}return wrapped}();console.log(run(2),run(4));
```

## prints {"mode":"copy"}: code

```
function factory(Target) {
	var saved = [3].pop();
	return function invoke() {
		return Target(saved, arguments[0]);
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
console.log(run(2), run(4));

```
