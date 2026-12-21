## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,29] ([29,30] name[30,35] )[35,36] {[37,38] return[41,47] function[48,56] ([57,58] )[58,59] {[60,61] name[65,72] .[72,73] name[73,76] ([76,77] name[77,82] )[82,83] ;[83,84] }[87,88] ([88,89] )[89,90] ;[90,91] }[93,94] for[96,99] ([100,101] var[101,104] name[105,108] in[109,111] {[112,113] name[114,119] :[119,120] num[121,122] ,[122,123] name[124,130] :[130,131] num[132,133] }[134,135] )[135,136] name[137,141] ([141,142] name[142,145] )[145,146] ;[146,147] }[148,149] )[149,150] ([150,151] )[151,152] ;[152,153] end=154
```

## parses: tree

```
Program[0,154] sourceType="module"
  body: ExpressionStatement[0,153]
    expression: CallExpression[0,152]
      callee: FunctionExpression[1,149]
        body: BlockStatement[13,149]
          body[0]: FunctionDeclaration[16,94]
            id: Identifier[25,29] name="show"
            params: Identifier[30,35] name="value"
            body: BlockStatement[37,94]
              body: ReturnStatement[41,91]
                argument: CallExpression[48,90]
                  callee: FunctionExpression[48,88]
                    body: BlockStatement[60,88]
                      body: ExpressionStatement[65,84]
                        expression: CallExpression[65,83]
                          callee: MemberExpression[65,76]
                            object: Identifier[65,72] name="console"
                            property: Identifier[73,76] name="log"
                          arguments: Identifier[77,82] name="value"
          body[1]: ForInStatement[96,147]
            left: VariableDeclaration[101,108] kind="var"
              declarations: VariableDeclarator[105,108]
                id: Identifier[105,108] name="key"
            right: ObjectExpression[112,135]
              properties[0]: Property[114,122] kind="init"
                key: Identifier[114,119] name="first"
                value: Literal[121,122] value=1 raw="1"
              properties[1]: Property[124,133] kind="init"
                key: Identifier[124,130] name="second"
                value: Literal[132,133] value=2 raw="2"
            body: ExpressionStatement[137,147]
              expression: CallExpression[137,146]
                callee: Identifier[137,141] name="show"
                arguments: Identifier[142,145] name="key"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    function show(value) {
      return function () {
        console.log(value);
      }();
    }
    for (var key in { first: 1, second: 2 }) show(key);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function show(value){return function(){console.log(value)}()}for(var key in{first:1,second:2})show(key)})();
```

## prints {"mode":"minify","compress":{"defaults":false,"inline":true,"reduce_vars":true,"side_effects":true,"unused":true},"mangle":false}: code

```
!function(){for(var key in{first:1,second:2})console.log(key)}();
```

## prints {"mode":"minify","compress":{"inline":false},"mangle":false}: code

```
!function(){function show(value){console.log(value)}for(var key in{first:1,second:2})show(key)}();
```

## prints {"mode":"copy"}: code

```
(function () {
	function show(value) {
		return function () {
			console.log(value);
		}();
	}
	for (var key in { first: 1, second: 2 }) show(key);
})();

```
