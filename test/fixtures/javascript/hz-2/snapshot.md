## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] if[16,18] ([19,20] num[20,21] )[21,22] {[23,24] var[27,30] name[31,32] =[33,34] num[35,36] ;[36,37] }[39,40] if[42,44] ([45,46] typeof[46,52] name[53,54] ==/!=/===/!==[55,58] string[59,70|60,69]="undefined" )[70,71] name[72,79] .[79,80] name[80,83] ([83,84] num[84,85] )[85,86] ;[86,87] }[88,89] )[89,90] ([90,91] )[91,92] ;[92,93] end=94
```

## parses: tree

```
Program[0,94] sourceType="module"
  body: ExpressionStatement[0,93]
    expression: CallExpression[0,92]
      callee: FunctionExpression[1,89]
        body: BlockStatement[13,89]
          body[0]: IfStatement[16,40]
            test: Literal[20,21] value=0 raw="0"
            consequent: BlockStatement[23,40]
              body: VariableDeclaration[27,37] kind="var"
                declarations: VariableDeclarator[31,36]
                  id: Identifier[31,32] name="a"
                  init: Literal[35,36] value=1 raw="1"
          body[1]: IfStatement[42,87]
            test: BinaryExpression[46,70] operator="==="
              left: UnaryExpression[46,54] prefix operator="typeof"
                argument: Identifier[53,54] name="a"
              right: Literal[59,70] value="undefined" raw="\"undefined\""
            consequent: ExpressionStatement[72,87]
              expression: CallExpression[72,86]
                callee: MemberExpression[72,83]
                  object: Identifier[72,79] name="console"
                  property: Identifier[80,83] name="log"
                arguments: Literal[84,85] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    if (0) {
      var a = 1;
    }
    if (typeof a === "undefined") console.log(1);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){if(0){var a=1}if(typeof a==="undefined")console.log(1)})();
```

## prints {"mode":"minify","compress":{},"ecma":2020,"mangle":false}: code

```
console.log(1);
```

## prints {"mode":"copy"}: code

```
(function () {
	if (0) {
		var a = 1;
	}
	if (typeof a === "undefined") console.log(1);
})();

```
