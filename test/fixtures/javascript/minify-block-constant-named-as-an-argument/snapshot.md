## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,15] )[15,16] {[17,18] return[20,26] name[27,28] ([28,29] num[29,30] )[30,31] ;[31,32] }[33,34] ([35,36] function[36,44] ([45,46] )[46,47] {[48,49] function[51,59] name[60,65] ([65,66] name[66,67] ,[67,68] name[69,70] )[70,71] {[72,73] name[76,79] name[80,85] =[86,87] name[88,93] ([93,94] name[94,95] ==/!=/===/!==[96,99] name[100,101] ?[102,103] num[104,105] :[106,107] name[108,109] )[109,110] ;[110,111] }[113,114] function[116,124] name[125,130] ([130,131] name[131,135] )[135,136] {[137,138] const[141,146] name[147,148] =[149,150] name[151,157] ([157,158] name[158,165] .[165,166] name[166,169] ([169,170] name[170,174] )[174,175] )[175,176] .[176,177] name[177,184] ([184,185] regexp[185,189|186,187|188,189]=/s/g ,[189,190] string[191,194|192,193]="y" )[194,195] ;[195,196] return[199,205] name[206,210] ([210,211] ([211,212] name[212,217] )[217,218] =>[219,221] name[222,226] ([226,227] ([227,228] name[228,229] )[229,230] =>[231,233] name[234,235] )[235,236] )[236,237] ;[237,238] }[240,241] function[243,251] name[252,257] ([257,258] name[258,263] ,[263,264] name[265,266] )[266,267] {[268,269] return[272,278] name[279,284] ([284,285] name[285,290] ,[290,291] [[292,293] name[293,294] ,[294,295] name[296,301] ][301,302] )[302,303] ;[303,304] }[306,307] name[309,316] .[316,317] name[317,320] ([320,321] name[321,326] ([326,327] num[327,328] ,[328,329] num[330,331] )[331,332] )[332,333] ;[333,334] }[335,336] )[336,337] ([337,338] )[338,339] ;[339,340] end=341
```

## parses: tree

```
Program[0,341] sourceType="module"
  body[0]: FunctionDeclaration[0,34]
    id: Identifier[9,13] name="call"
    params: Identifier[14,15] name="f"
    body: BlockStatement[17,34]
      body: ReturnStatement[20,32]
        argument: CallExpression[27,31]
          callee: Identifier[27,28] name="f"
          arguments: Literal[29,30] value=1 raw="1"
  body[1]: ExpressionStatement[35,340]
    expression: CallExpression[35,339]
      callee: FunctionExpression[36,336]
        body: BlockStatement[48,336]
          body[0]: FunctionDeclaration[51,114]
            id: Identifier[60,65] name="outer"
            params[0]: Identifier[66,67] name="y"
            params[1]: Identifier[69,70] name="e"
            body: BlockStatement[72,114]
              body: VariableDeclaration[76,111] kind="let"
                declarations: VariableDeclarator[80,110]
                  id: Identifier[80,85] name="value"
                  init: CallExpression[88,110]
                    callee: Identifier[88,93] name="inner"
                    arguments: ConditionalExpression[94,109]
                      test: BinaryExpression[94,101] operator="==="
                        left: Identifier[94,95] name="y"
                        right: Identifier[100,101] name="e"
                      consequent: Literal[104,105] value=1 raw="1"
                      alternate: Identifier[108,109] name="e"
          body[1]: FunctionDeclaration[116,241]
            id: Identifier[125,130] name="inner"
            params: Identifier[131,135] name="item"
            body: BlockStatement[137,241]
              body[0]: VariableDeclaration[141,196] kind="const"
                declarations: VariableDeclarator[147,195]
                  id: Identifier[147,148] name="e"
                  init: CallExpression[151,195]
                    callee: MemberExpression[151,184]
                      object: CallExpression[151,176]
                        callee: Identifier[151,157] name="String"
                        arguments: CallExpression[158,175]
                          callee: MemberExpression[158,169]
                            object: Identifier[158,165] name="console"
                            property: Identifier[166,169] name="log"
                          arguments: Identifier[170,174] name="item"
                      property: Identifier[177,184] name="replace"
                    arguments[0]: Literal[185,189] raw="/s/g"
                    arguments[1]: Literal[191,194] value="y" raw="\"y\""
              body[1]: ReturnStatement[199,238]
                argument: CallExpression[206,237]
                  callee: Identifier[206,210] name="call"
                  arguments: ArrowFunctionExpression[211,236] expression
                    params: Identifier[212,217] name="other"
                    body: CallExpression[222,236]
                      callee: Identifier[222,226] name="call"
                      arguments: ArrowFunctionExpression[227,235] expression
                        params: Identifier[228,229] name="x"
                        body: Identifier[234,235] name="e"
          body[2]: FunctionDeclaration[243,307]
            id: Identifier[252,257] name="start"
            params[0]: Identifier[258,263] name="value"
            params[1]: Identifier[265,266] name="x"
            body: BlockStatement[268,307]
              body: ReturnStatement[272,304]
                argument: CallExpression[279,303]
                  callee: Identifier[279,284] name="outer"
                  arguments[0]: Identifier[285,290] name="value"
                  arguments[1]: ArrayExpression[292,302]
                    elements[0]: Identifier[293,294] name="x"
                    elements[1]: Identifier[296,301] name="value"
          body[3]: ExpressionStatement[309,334]
            expression: CallExpression[309,333]
              callee: MemberExpression[309,320]
                object: Identifier[309,316] name="console"
                property: Identifier[317,320] name="log"
              arguments: CallExpression[321,332]
                callee: Identifier[321,326] name="start"
                arguments[0]: Literal[327,328] value=4 raw="4"
                arguments[1]: Literal[330,331] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
function call(f) {
  return f(1);
}
(
  function () {
    function outer(y, e) {
      let value = inner(y === e ? 1 : e);
    }
    function inner(item) {
      const e = String(console.log(item)).replace(/s/g, "y");
      return call((other) => call((x) => e));
    }
    function start(value, x) {
      return outer(value, [x, value]);
    }
    console.log(start(4, 5));
  }
)();
```

## prints {"mode":"minify"}: code

```
function call(f){return f(1)}(function(){function outer(y,e){let value=inner(y===e?1:e)}function inner(item){const e=String(console.log(item)).replace(/s/g,"y");return call(other=>call(x=>e))}function start(value,x){return outer(value,[x,value])}console.log(start(4,5))})();
```

## prints {"mode":"minify","compress":{},"mangle":false,"sourceType":"script"}: code

```
function call(f){return f(1)}console.log(function(e){!function(item){let e=String(console.log(item)).replace(/s/g,"y");call(other=>call(x=>e))}(e===4?1:e)}([5,4]));
```

## prints {"mode":"minify","compress":{},"mangle":true,"sourceType":"script"}: code

```
function call(e){return e(1)}console.log(function(n){!function(e){let n=String(console.log(e)).replace(/s/g,"y");call(e=>call(e=>n))}(n===4?1:n)}([5,4]));
```

## prints {"mode":"copy"}: code

```
function call(f) {
	return f(1);
}
(function () {
	function outer(y, e) {
		let value = inner(y === e ? 1 : e);
	}
	function inner(item) {
		const e = String(console.log(item)).replace(/s/g, "y");
		return call((other) => call((x) => e));
	}
	function start(value, x) {
		return outer(value, [x, value]);
	}
	console.log(start(4, 5));
})();

```
