## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] while[16,21] ([22,23] name[23,26] ([26,27] )[27,28] )[28,29] ;[29,30] function[32,40] name[41,44] ([44,45] )[45,46] {[47,48] var[51,54] name[55,61] =[62,63] name[64,71] .[71,72] name[72,75] ([75,76] string[76,82|77,81]="once" )[82,83] ;[83,84] }[86,87] }[88,89] )[89,90] ([90,91] )[91,92] ;[92,93] end=94
```

## parses: tree

```
Program[0,94] sourceType="module"
  body: ExpressionStatement[0,93]
    expression: CallExpression[0,92]
      callee: FunctionExpression[1,89]
        body: BlockStatement[13,89]
          body[0]: WhileStatement[16,30]
            test: CallExpression[23,28]
              callee: Identifier[23,26] name="run"
            body: EmptyStatement[29,30]
          body[1]: FunctionDeclaration[32,87]
            id: Identifier[41,44] name="run"
            body: BlockStatement[47,87]
              body: VariableDeclaration[51,84] kind="var"
                declarations: VariableDeclarator[55,83]
                  id: Identifier[55,61] name="result"
                  init: CallExpression[64,83]
                    callee: MemberExpression[64,75]
                      object: Identifier[64,71] name="console"
                      property: Identifier[72,75] name="log"
                    arguments: Literal[76,82] value="once" raw="\"once\""
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    while (run()) ;
    function run() {
      var result = console.log("once");
    }
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){while(run());function run(){var result=console.log("once")}})();
```

## prints {"mode":"minify","compress":true,"mangle":false,"module":false}: code

```
console.log("once");
```

## prints {"mode":"copy"}: code

```
(function () {
	while (run());
	function run() {
		var result = console.log("once");
	}
})();

```
