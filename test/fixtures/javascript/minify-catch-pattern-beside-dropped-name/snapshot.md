## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] try[16,19] {[20,21] throw[24,29] [[30,31] num[31,32] ,[32,33] num[34,35] ][35,36] ;[36,37] }[39,40] catch[41,46] ([47,48] [[48,49] name[49,50] ,[50,51] name[52,53] ][53,54] )[54,55] {[56,57] name[60,67] .[67,68] name[68,71] ([71,72] name[72,73] ,[73,74] name[75,76] )[76,77] ;[77,78] }[80,81] function[83,91] name[92,93] ([93,94] )[94,95] {[96,97] }[97,98] }[99,100] )[100,101] ([101,102] )[102,103] ;[103,104] end=105
```

## parses: tree

```
Program[0,105] sourceType="module"
  body: ExpressionStatement[0,104]
    expression: CallExpression[0,103]
      callee: FunctionExpression[1,100]
        body: BlockStatement[13,100]
          body[0]: TryStatement[16,81]
            block: BlockStatement[20,40]
              body: ThrowStatement[24,37]
                argument: ArrayExpression[30,36]
                  elements[0]: Literal[31,32] value=1 raw="1"
                  elements[1]: Literal[34,35] value=2 raw="2"
            handler: CatchClause[41,81]
              param: ArrayPattern[48,54]
                elements[0]: Identifier[49,50] name="b"
                elements[1]: Identifier[52,53] name="d"
              body: BlockStatement[56,81]
                body: ExpressionStatement[60,78]
                  expression: CallExpression[60,77]
                    callee: MemberExpression[60,71]
                      object: Identifier[60,67] name="console"
                      property: Identifier[68,71] name="log"
                    arguments[0]: Identifier[72,73] name="b"
                    arguments[1]: Identifier[75,76] name="d"
          body[1]: FunctionDeclaration[83,98]
            id: Identifier[92,93] name="d"
            body: BlockStatement[96,98]
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    try {
      throw [1, 2];
    } catch ([b, d]) {
      console.log(b, d);
    }
    function d() {}
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){try{throw[1,2]}catch([b,d]){console.log(b,d)}function d(){}})();
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":true,"toplevel":true,"module":true}: code

```
try{throw[1,2]}catch([o,c]){console.log(o,c)}
```

## prints {"mode":"copy"}: code

```
(function () {
	try {
		throw [1, 2];
	} catch ([b, d]) {
		console.log(b, d);
	}
	function d() {}
})();

```
