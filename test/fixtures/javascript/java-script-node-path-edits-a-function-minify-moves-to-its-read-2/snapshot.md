## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[16,19] name[20,21] =[22,23] name[24,25] ([25,26] name[26,27] ,[27,28] true[29,33] )[33,34] ;[34,35] function[37,45] name[46,47] ([47,48] name[48,49] ,[49,50] name[51,52] )[52,53] {[54,55] name[58,59] ([59,60] name[60,61] )[61,62] ;[62,63] }[65,66] name[68,74] .[74,75] name[75,76] =[77,78] name[79,80] ;[80,81] }[82,83] )[83,84] ([84,85] )[85,86] ;[86,87] end=88
```

## parses: tree

```
Program[0,88] sourceType="module"
  body: ExpressionStatement[0,87]
    expression: CallExpression[0,86]
      callee: FunctionExpression[1,83]
        body: BlockStatement[13,83]
          body[0]: VariableDeclaration[16,35] kind="var"
            declarations: VariableDeclarator[20,34]
              id: Identifier[20,21] name="b"
              init: CallExpression[24,34]
                callee: Identifier[24,25] name="g"
                arguments[0]: Identifier[26,27] name="h"
                arguments[1]: Literal[29,33] value=true raw="true"
          body[1]: FunctionDeclaration[37,66]
            id: Identifier[46,47] name="h"
            params[0]: Identifier[48,49] name="o"
            params[1]: Identifier[51,52] name="i"
            body: BlockStatement[54,66]
              body: ExpressionStatement[58,63]
                expression: CallExpression[58,62]
                  callee: Identifier[58,59] name="o"
                  arguments: Identifier[60,61] name="i"
          body[2]: ExpressionStatement[68,81]
            expression: AssignmentExpression[68,80] operator="="
              left: MemberExpression[68,76]
                object: Identifier[68,74] name="window"
                property: Identifier[75,76] name="b"
              right: Identifier[79,80] name="b"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var b = g(h, true);
    function h(o, i) {
      o(i);
    }
    window.b = b;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var b=g(h,true);function h(o,i){o(i)}window.b=b})();
```

## prints {"mode":"copy"}: code

```
(function () {
	var b = g(h, true);
	function h(o, i) {
		o(i);
	}
	window.b = b;
})();

```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
!function(){var b=g(function(o,i){o(i)},!0);window.b=b}();
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false,"visit":{"types":["FunctionDeclaration"],"exit":false}}: code

```
!function(){var b=g(function(o,i){o(i)},!0);window.b=b}();
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false,"visit":{"types":["FunctionDeclaration"],"exit":false}}: visits

```
FunctionDeclaration[37,66]
```
