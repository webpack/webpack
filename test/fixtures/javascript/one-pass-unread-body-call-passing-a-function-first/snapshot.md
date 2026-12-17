## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] [[11,12] ][12,13] ;[13,14] var[15,18] name[19,20] =[21,22] num[23,24] ;[24,25] function[26,34] name[35,36] ([36,37] )[37,38] {[39,40] var[42,45] name[46,47] =[48,49] ([50,51] function[51,59] ([60,61] )[61,62] {[63,64] name[67,68] =[69,70] num[71,72] ;[72,73] }[75,76] )[76,77] ([77,78] void[78,82] void[83,87] function[88,96] ([97,98] )[98,99] {[100,101] name[104,108] .[108,109] name[109,113] ([113,114] num[114,115] )[115,116] ;[116,117] }[119,120] ([120,121] )[121,122] )[122,123] ;[123,124] }[125,126] name[127,128] ([128,129] )[129,130] ;[130,131] name[132,139] .[139,140] name[140,143] ([143,144] name[144,148] ,[148,149] name[150,151] )[151,152] ;[152,153] end=154
```

## parses: tree

```
Program[0,154] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[11,13]
  body[1]: VariableDeclaration[15,25] kind="var"
    declarations: VariableDeclarator[19,24]
      id: Identifier[19,20] name="c"
      init: Literal[23,24] value=0 raw="0"
  body[2]: FunctionDeclaration[26,126]
    id: Identifier[35,36] name="f"
    body: BlockStatement[39,126]
      body: VariableDeclaration[42,124] kind="var"
        declarations: VariableDeclarator[46,123]
          id: Identifier[46,47] name="u"
          init: CallExpression[50,123]
            callee: FunctionExpression[51,76]
              body: BlockStatement[63,76]
                body: ExpressionStatement[67,73]
                  expression: AssignmentExpression[67,72] operator="="
                    left: Identifier[67,68] name="c"
                    right: Literal[71,72] value=1 raw="1"
            arguments: UnaryExpression[78,122] prefix operator="void"
              argument: UnaryExpression[83,122] prefix operator="void"
                argument: CallExpression[88,122]
                  callee: FunctionExpression[88,120]
                    body: BlockStatement[100,120]
                      body: ExpressionStatement[104,117]
                        expression: CallExpression[104,116]
                          callee: MemberExpression[104,113]
                            object: Identifier[104,108] name="seen"
                            property: Identifier[109,113] name="push"
                          arguments: Literal[114,115] value=1 raw="1"
  body[3]: ExpressionStatement[127,131]
    expression: CallExpression[127,130]
      callee: Identifier[127,128] name="f"
  body[4]: ExpressionStatement[132,153]
    expression: CallExpression[132,152]
      callee: MemberExpression[132,143]
        object: Identifier[132,139] name="console"
        property: Identifier[140,143] name="log"
      arguments[0]: Identifier[144,148] name="seen"
      arguments[1]: Identifier[150,151] name="c"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
var c = 0;
function f() {
  var u =
    function () {
      c = 1;
    }(
      void void function () {
        seen.push(1);
      }()
    );
}
f();
console.log(seen, c);
```

## prints {"mode":"minify"}: code

```
var seen=[];var c=0;function f(){var u=function(){c=1}(void void function(){seen.push(1)}())}f();console.log(seen,c);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var seen=[],c=0;function f(){(function(){seen.push(1)}()),c=1}f(),console.log(seen,c);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var seen=[],c=0;function f(){(function(){seen.push(1)}()),c=1}f(),console.log(seen,c);
```

## prints {"mode":"copy"}: code

```
var seen = [];
var c = 0;
function f() {
	var u = (function () {
		c = 1;
	})(void void function () {
		seen.push(1);
	}());
}
f();
console.log(seen, c);

```
