## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,16] )[16,17] {[18,19] ([21,22] function[22,30] ([31,32] )[32,33] {[34,35] try[38,41] {[42,43] throw[47,52] num[53,54] ;[54,55] }[58,59] catch[60,65] ([66,67] name[67,71] )[71,72] {[73,74] var[78,81] name[82,83] =[84,85] num[86,87] ;[87,88] name[92,99] .[99,100] name[100,103] ([103,104] name[104,108] ,[108,109] name[110,111] )[111,112] ;[112,113] }[116,117] }[119,120] )[120,121] ([121,122] )[122,123] ;[123,124] }[125,126] name[127,128] ([128,129] )[129,130] ;[130,131] end=132
```

## parses: tree

```
Program[0,132] sourceType="module"
  body[0]: FunctionDeclaration[0,126]
    id: Identifier[9,10] name="f"
    params: Identifier[11,16] name="outer"
    body: BlockStatement[18,126]
      body: ExpressionStatement[21,124]
        expression: CallExpression[21,123]
          callee: FunctionExpression[22,120]
            body: BlockStatement[34,120]
              body: TryStatement[38,117]
                block: BlockStatement[42,59]
                  body: ThrowStatement[47,55]
                    argument: Literal[53,54] value=0 raw="0"
                handler: CatchClause[60,117]
                  param: Identifier[67,71] name="oops"
                  body: BlockStatement[73,117]
                    body[0]: VariableDeclaration[78,88] kind="var"
                      declarations: VariableDeclarator[82,87]
                        id: Identifier[82,83] name="a"
                        init: Literal[86,87] value=1 raw="1"
                    body[1]: ExpressionStatement[92,113]
                      expression: CallExpression[92,112]
                        callee: MemberExpression[92,103]
                          object: Identifier[92,99] name="console"
                          property: Identifier[100,103] name="log"
                        arguments[0]: Identifier[104,108] name="oops"
                        arguments[1]: Identifier[110,111] name="a"
  body[1]: ExpressionStatement[127,131]
    expression: CallExpression[127,130]
      callee: Identifier[127,128] name="f"
```

## prints {"mode":"beautify"}: code

```
function f(outer) {
  (
    function () {
      try {
        throw 0;
      } catch (oops) {
        var a = 1;
        console.log(oops, a);
      }
    }
  )();
}
f();
```

## prints {"mode":"minify"}: code

```
function f(outer){(function(){try{throw 0}catch(oops){var a=1;console.log(oops,a)}})()}f();
```

## prints {"mode":"minify","compress":{"passes":1},"module":false,"mangle":true}: code

```
function f(o){try{throw 0}catch(o){console.log(o,1)}}f();
```

## prints {"mode":"copy"}: code

```
function f(outer) {
	(function () {
		try {
			throw 0;
		} catch (oops) {
			var a = 1;
			console.log(oops, a);
		}
	})();
}
f();

```
