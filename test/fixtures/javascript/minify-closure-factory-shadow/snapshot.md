## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,23] )[23,24] {[25,26] var[28,31] name[32,37] =[38,39] [[40,41] num[41,42] ][42,43] .[43,44] name[44,47] ([47,48] )[48,49] ;[49,50] return[52,58] function[59,67] name[68,74] ([74,75] name[75,78] )[78,79] {[80,81] return[84,90] name[91,97] ([97,98] name[98,103] ,[103,104] name[105,108] )[108,109] ;[109,110] }[112,113] ;[113,114] }[115,116] var[117,120] name[121,124] =[125,126] ([127,128] function[128,136] ([137,138] name[138,144] )[144,145] {[146,147] name[149,156] .[156,157] name[157,160] ([160,161] name[161,164] .[164,165] name[165,171] )[171,172] ;[172,173] var[175,178] name[179,186] =[187,188] name[189,196] ([196,197] name[197,200] )[200,201] ;[201,202] function[204,212] name[213,216] ([216,217] name[217,221] ,[221,222] name[223,228] )[228,229] {[230,231] return[234,240] name[241,245] +/-[246,247] name[248,253] +/-[254,255] name[256,262] ;[262,263] }[265,266] return[268,274] name[275,282] ;[282,283] }[284,285] )[285,286] ([286,287] num[287,288] )[288,289] ;[289,290] name[291,298] .[298,299] name[299,302] ([302,303] name[303,306] ([306,307] num[307,308] )[308,309] ,[309,310] name[311,314] ([314,315] num[315,316] )[316,317] )[317,318] ;[318,319] end=320
```

## parses: tree

```
Program[0,320] sourceType="module"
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
          params: Identifier[75,78] name="add"
          body: BlockStatement[80,113]
            body: ReturnStatement[84,110]
              argument: CallExpression[91,109]
                callee: Identifier[91,97] name="Target"
                arguments[0]: Identifier[98,103] name="saved"
                arguments[1]: Identifier[105,108] name="add"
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
  body[2]: ExpressionStatement[291,319]
    expression: CallExpression[291,318]
      callee: MemberExpression[291,302]
        object: Identifier[291,298] name="console"
        property: Identifier[299,302] name="log"
      arguments[0]: CallExpression[303,309]
        callee: Identifier[303,306] name="run"
        arguments: Literal[307,308] value=2 raw="2"
      arguments[1]: CallExpression[311,317]
        callee: Identifier[311,314] name="run"
        arguments: Literal[315,316] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function factory(Target) {
  var saved = [3].pop();
  return function invoke(add) {
    return Target(saved, add);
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
function factory(Target){var saved=[3].pop();return function invoke(add){return Target(saved,add)}}var run=function(offset){console.log(add.length);var wrapped=factory(add);function add(left,right){return left+right+offset}return wrapped}(1);console.log(run(2),run(4));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var run=function(){console.log(add.length);var wrapped=function(Target){var saved=[3].pop();return function(add){return Target(saved,add)}}(add);function add(left,right){return left+right+1}return wrapped}();console.log(run(2),run(4));
```

## prints {"mode":"copy"}: code

```
function factory(Target) {
	var saved = [3].pop();
	return function invoke(add) {
		return Target(saved, add);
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
