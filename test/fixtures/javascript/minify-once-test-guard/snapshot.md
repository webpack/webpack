## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] ([16,17] function[17,25] name[26,31] ([31,32] )[32,33] {[34,35] while[38,43] ([44,45] name[45,52] .[52,53] name[53,56] ([56,57] string[57,64|58,63]="guard" )[64,65] ==/!=/===/!==[66,69] name[70,79] &&[80,82] name[83,86] ([86,87] )[87,88] )[88,89] ;[89,90] }[92,93] )[93,94] ([94,95] )[95,96] ;[96,97] function[99,107] name[108,111] ([111,112] )[112,113] {[114,115] name[118,125] .[125,126] name[126,129] ([129,130] string[130,138|131,137]="effect" )[138,139] ;[139,140] }[142,143] }[144,145] )[145,146] ([146,147] )[147,148] ;[148,149] end=150
```

## parses: tree

```
Program[0,150] sourceType="module"
  body: ExpressionStatement[0,149]
    expression: CallExpression[0,148]
      callee: FunctionExpression[1,145]
        body: BlockStatement[13,145]
          body[0]: ExpressionStatement[16,97]
            expression: CallExpression[16,96]
              callee: FunctionExpression[17,93]
                id: Identifier[26,31] name="inner"
                body: BlockStatement[34,93]
                  body: WhileStatement[38,90]
                    test: LogicalExpression[45,88] operator="&&"
                      left: BinaryExpression[45,79] operator="==="
                        left: CallExpression[45,65]
                          callee: MemberExpression[45,56]
                            object: Identifier[45,52] name="console"
                            property: Identifier[53,56] name="log"
                          arguments: Literal[57,64] value="guard" raw="\"guard\""
                        right: Identifier[70,79] name="undefined"
                      right: CallExpression[83,88]
                        callee: Identifier[83,86] name="run"
                    body: EmptyStatement[89,90]
          body[1]: FunctionDeclaration[99,143]
            id: Identifier[108,111] name="run"
            body: BlockStatement[114,143]
              body: ExpressionStatement[118,140]
                expression: CallExpression[118,139]
                  callee: MemberExpression[118,129]
                    object: Identifier[118,125] name="console"
                    property: Identifier[126,129] name="log"
                  arguments: Literal[130,138] value="effect" raw="\"effect\""
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    (
      function inner() {
        while (console.log("guard") === undefined && run()) ;
      }
    )();
    function run() {
      console.log("effect");
    }
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){(function inner(){while(console.log("guard")===undefined&&run());})();function run(){console.log("effect")}})();
```

## prints {"mode":"minify","compress":true,"mangle":false,"module":false}: code

```
console.log("guard")===void 0&&console.log("effect");
```

## prints {"mode":"copy"}: code

```
(function () {
	(function inner() {
		while (console.log("guard") === undefined && run());
	})();
	function run() {
		console.log("effect");
	}
})();

```
