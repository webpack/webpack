## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] ([17,18] function[18,26] ([27,28] name[28,29] ,[29,30] name[31,32] )[32,33] {[34,35] name[38,45] .[45,46] name[46,49] ([49,50] name[50,51] )[51,52] ;[52,53] }[55,56] )[56,57] ([57,58] num[58,59] ,[59,60] name[61,62] )[62,63] ;[63,64] }[65,66] name[67,68] ([68,69] [[69,70] num[70,71] ][71,72] )[72,73] ;[73,74] name[75,76] ([76,77] [[77,78] num[78,79] ][79,80] )[80,81] ;[81,82] end=83
```

## parses: tree

```
Program[0,83] sourceType="module"
  body[0]: FunctionDeclaration[0,66]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[14,66]
      body: ExpressionStatement[17,64]
        expression: CallExpression[17,63]
          callee: FunctionExpression[18,56]
            params[0]: Identifier[28,29] name="a"
            params[1]: Identifier[31,32] name="b"
            body: BlockStatement[34,56]
              body: ExpressionStatement[38,53]
                expression: CallExpression[38,52]
                  callee: MemberExpression[38,49]
                    object: Identifier[38,45] name="console"
                    property: Identifier[46,49] name="log"
                  arguments: Identifier[50,51] name="b"
          arguments[0]: Literal[58,59] value=3 raw="3"
          arguments[1]: Identifier[61,62] name="x"
  body[1]: ExpressionStatement[67,74]
    expression: CallExpression[67,73]
      callee: Identifier[67,68] name="f"
      arguments: ArrayExpression[69,72]
        elements: Literal[70,71] value=1 raw="1"
  body[2]: ExpressionStatement[75,82]
    expression: CallExpression[75,81]
      callee: Identifier[75,76] name="f"
      arguments: ArrayExpression[77,80]
        elements: Literal[78,79] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  (
    function (a, b) {
      console.log(b);
    }
  )(3, x);
}
f([1]);
f([2]);
```

## prints {"mode":"minify"}: code

```
function f(x){(function(a,b){console.log(b)})(3,x)}f([1]);f([2]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"ecma":2020,"mangle":false}: code

```
function f(x){console.log(x)}f([1]),f([2]);
```

## prints {"mode":"copy"}: code

```
function f(x) {
	(function (a, b) {
		console.log(b);
	})(3, x);
}
f([1]);
f([2]);

```
