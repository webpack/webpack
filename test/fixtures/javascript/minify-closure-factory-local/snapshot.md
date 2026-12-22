## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,23] )[23,24] {[25,26] var[28,31] name[32,37] =[38,39] [[40,41] num[41,42] ][42,43] .[43,44] name[44,47] ([47,48] )[48,49] ;[49,50] return[52,58] function[59,67] name[68,74] ([74,75] name[75,80] )[80,81] {[82,83] return[86,92] name[93,99] ([99,100] name[100,105] ,[105,106] name[107,112] )[112,113] ;[113,114] }[116,117] ;[117,118] }[119,120] var[121,124] name[125,128] =[129,130] ([131,132] function[132,140] ([141,142] name[142,148] )[148,149] {[150,151] name[153,160] .[160,161] name[161,164] ([164,165] name[165,168] .[168,169] name[169,175] )[175,176] ;[176,177] var[179,182] name[183,190] =[191,192] name[193,200] ([200,201] name[201,204] )[204,205] ;[205,206] function[208,216] name[217,220] ([220,221] name[221,225] ,[225,226] name[227,232] )[232,233] {[234,235] return[238,244] name[245,249] +/-[250,251] name[252,257] +/-[258,259] name[260,266] ;[266,267] }[269,270] return[272,278] name[279,286] ;[286,287] }[288,289] )[289,290] ([290,291] num[291,292] )[292,293] ;[293,294] name[295,302] .[302,303] name[303,306] ([306,307] name[307,310] ([310,311] num[311,312] )[312,313] ,[313,314] name[315,318] ([318,319] num[319,320] )[320,321] )[321,322] ;[322,323] end=324
```

## parses: tree

```
Program[0,324] sourceType="module"
  body[0]: FunctionDeclaration[0,120]
    id: Identifier[9,16] name="factory"
    params: Identifier[17,23] name="Target"
    body: BlockStatement[25,120]
      body[0]: VariableDeclaration[28,50] kind="var"
        declarations: VariableDeclarator[32,49]
          id: Identifier[32,37] name="saved"
          init: CallExpression[40,49]
            callee: MemberExpression[40,47]
              object: ArrayExpression[40,43]
                elements: Literal[41,42] value=3 raw="3"
              property: Identifier[44,47] name="pop"
      body[1]: ReturnStatement[52,118]
        argument: FunctionExpression[59,117]
          id: Identifier[68,74] name="invoke"
          params: Identifier[75,80] name="value"
          body: BlockStatement[82,117]
            body: ReturnStatement[86,114]
              argument: CallExpression[93,113]
                callee: Identifier[93,99] name="Target"
                arguments[0]: Identifier[100,105] name="saved"
                arguments[1]: Identifier[107,112] name="value"
  body[1]: VariableDeclaration[121,294] kind="var"
    declarations: VariableDeclarator[125,293]
      id: Identifier[125,128] name="run"
      init: CallExpression[131,293]
        callee: FunctionExpression[132,289]
          params: Identifier[142,148] name="offset"
          body: BlockStatement[150,289]
            body[0]: ExpressionStatement[153,177]
              expression: CallExpression[153,176]
                callee: MemberExpression[153,164]
                  object: Identifier[153,160] name="console"
                  property: Identifier[161,164] name="log"
                arguments: MemberExpression[165,175]
                  object: Identifier[165,168] name="add"
                  property: Identifier[169,175] name="length"
            body[1]: VariableDeclaration[179,206] kind="var"
              declarations: VariableDeclarator[183,205]
                id: Identifier[183,190] name="wrapped"
                init: CallExpression[193,205]
                  callee: Identifier[193,200] name="factory"
                  arguments: Identifier[201,204] name="add"
            body[2]: FunctionDeclaration[208,270]
              id: Identifier[217,220] name="add"
              params[0]: Identifier[221,225] name="left"
              params[1]: Identifier[227,232] name="right"
              body: BlockStatement[234,270]
                body: ReturnStatement[238,267]
                  argument: BinaryExpression[245,266] operator="+"
                    left: BinaryExpression[245,257] operator="+"
                      left: Identifier[245,249] name="left"
                      right: Identifier[252,257] name="right"
                    right: Identifier[260,266] name="offset"
            body[3]: ReturnStatement[272,287]
              argument: Identifier[279,286] name="wrapped"
        arguments: Literal[291,292] value=1 raw="1"
  body[2]: ExpressionStatement[295,323]
    expression: CallExpression[295,322]
      callee: MemberExpression[295,306]
        object: Identifier[295,302] name="console"
        property: Identifier[303,306] name="log"
      arguments[0]: CallExpression[307,313]
        callee: Identifier[307,310] name="run"
        arguments: Literal[311,312] value=2 raw="2"
      arguments[1]: CallExpression[315,321]
        callee: Identifier[315,318] name="run"
        arguments: Literal[319,320] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function factory(Target) {
  var saved = [3].pop();
  return function invoke(value) {
    return Target(saved, value);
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
function factory(Target){var saved=[3].pop();return function invoke(value){return Target(saved,value)}}var run=function(offset){console.log(add.length);var wrapped=factory(add);function add(left,right){return left+right+offset}return wrapped}(1);console.log(run(2),run(4));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var run=function(){console.log(add.length);var saved,wrapped=(saved=[3].pop(),function(value){return add(saved,value)});function add(left,right){return left+right+1}return wrapped}();console.log(run(2),run(4));
```

## prints {"mode":"copy"}: code

```
function factory(Target) {
	var saved = [3].pop();
	return function invoke(value) {
		return Target(saved, value);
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
