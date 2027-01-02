## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] var[18,21] name[22,23] =[24,25] name[26,31] ([31,32] )[32,33] ,[33,34] name[37,43] =[44,45] ([46,47] function[47,55] ([56,57] name[57,58] )[58,59] {[60,61] var[65,68] name[69,70] =[71,72] name[73,79] ([79,80] name[80,81] )[81,82] ;[82,83] name[87,90] ([90,91] name[91,92] )[92,93] ;[93,94] name[98,101] ([101,102] name[102,103] )[103,104] ;[104,105] }[108,109] )[109,110] ([110,111] name[111,114] )[114,115] ,[115,116] name[119,123] =[124,125] name[126,129] ([129,130] )[130,131] ;[131,132] return[134,140] [[141,142] name[142,143] ,[143,144] name[145,146] ,[146,147] name[148,152] ,[152,153] name[154,158] ][158,159] ;[159,160] }[161,162] end=163
```

## parses: tree

```
Program[0,163] sourceType="module"
  body: FunctionDeclaration[0,162]
    id: Identifier[9,12] name="run"
    body: BlockStatement[15,162]
      body[0]: VariableDeclaration[18,132] kind="var"
        declarations[0]: VariableDeclarator[22,33]
          id: Identifier[22,23] name="a"
          init: CallExpression[26,33]
            callee: Identifier[26,31] name="first"
        declarations[1]: VariableDeclarator[37,115]
          id: Identifier[37,43] name="unused"
          init: CallExpression[46,115]
            callee: FunctionExpression[47,109]
              params: Identifier[57,58] name="y"
              body: BlockStatement[60,109]
                body[0]: VariableDeclaration[65,83] kind="var"
                  declarations: VariableDeclarator[69,82]
                    id: Identifier[69,70] name="x"
                    init: CallExpression[73,82]
                      callee: Identifier[73,79] name="effect"
                      arguments: Identifier[80,81] name="y"
                body[1]: ExpressionStatement[87,94]
                  expression: CallExpression[87,93]
                    callee: Identifier[87,90] name="log"
                    arguments: Identifier[91,92] name="x"
                body[2]: ExpressionStatement[98,105]
                  expression: CallExpression[98,104]
                    callee: Identifier[98,101] name="log"
                    arguments: Identifier[102,103] name="x"
            arguments: Identifier[111,114] name="arg"
        declarations[2]: VariableDeclarator[119,131]
          id: Identifier[119,123] name="live"
          init: CallExpression[126,131]
            callee: Identifier[126,129] name="get"
      body[1]: ReturnStatement[134,160]
        argument: ArrayExpression[141,159]
          elements[0]: Identifier[142,143] name="a"
          elements[1]: Identifier[145,146] name="a"
          elements[2]: Identifier[148,152] name="live"
          elements[3]: Identifier[154,158] name="live"
```

## prints {"mode":"beautify"}: code

```
function run() {
  var a = first(),
  unused =
    function (y) {
      var x = effect(y);
      log(x);
      log(x);
    }(arg),
  live = get();
  return [a, a, live, live];
}
```

## prints {"mode":"minify"}: code

```
function run(){var a=first(),unused=function(y){var x=effect(y);log(x);log(x)}(arg),live=get();return[a,a,live,live]}
```

## prints {"mode":"copy"}: code

```
function run() {
	var a = first(),
		unused = (function (y) {
			var x = effect(y);
			log(x);
			log(x);
		})(arg),
		live = get();
	return [a, a, live, live];
}

```

## prints {"mode":"minify","mangle":false}: code

```
function run(){var a=first(),live=(function(y){var x=effect(y);log(x),log(x)}(arg),get());return[a,a,live,live]}
```
