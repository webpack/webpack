## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] name[17,18] ([18,19] )[19,20] ;[20,21] ([23,24] function[24,32] ([33,34] )[34,35] {[36,37] name[40,41] ([41,42] name[42,51] )[51,52] ;[52,53] }[55,56] )[56,57] ([57,58] )[58,59] ;[59,60] name[62,63] ([63,64] )[64,65] ;[65,66] for[68,71] ([72,73] ;[73,74] name[75,76] .[76,77] name[77,78] ;[78,79] )[80,81] name[82,83] .[83,84] name[84,85] ([85,86] )[86,87] ;[87,88] }[89,90] name[91,92] ([92,93] )[93,94] ;[94,95] end=96
```

## parses: tree

```
Program[0,96] sourceType="module"
  body[0]: FunctionDeclaration[0,90]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="o"
    body: BlockStatement[14,90]
      body[0]: ExpressionStatement[17,21]
        expression: CallExpression[17,20]
          callee: Identifier[17,18] name="h"
      body[1]: ExpressionStatement[23,60]
        expression: CallExpression[23,59]
          callee: FunctionExpression[24,56]
            body: BlockStatement[36,56]
              body: ExpressionStatement[40,53]
                expression: CallExpression[40,52]
                  callee: Identifier[40,41] name="a"
                  arguments: Identifier[42,51] name="arguments"
      body[2]: ExpressionStatement[62,66]
        expression: CallExpression[62,65]
          callee: Identifier[62,63] name="k"
      body[3]: ForStatement[68,88]
        test: MemberExpression[75,78]
          object: Identifier[75,76] name="o"
          property: Identifier[77,78] name="x"
        body: ExpressionStatement[82,88]
          expression: CallExpression[82,87]
            callee: MemberExpression[82,85]
              object: Identifier[82,83] name="o"
              property: Identifier[84,85] name="y"
  body[1]: ExpressionStatement[91,95]
    expression: CallExpression[91,94]
      callee: Identifier[91,92] name="f"
```

## prints {"mode":"beautify"}: code

```
function f(o) {
  h();
  (
    function () {
      a(arguments);
    }
  )();
  k();
  for (;o.x;) o.y();
}
f();
```

## prints {"mode":"minify"}: code

```
function f(o){h();(function(){a(arguments)})();k();for(;o.x;)o.y()}f();
```

## prints {"mode":"copy"}: code

```
function f(o) {
	h();
	(function () {
		a(arguments);
	})();
	k();
	for (; o.x; ) o.y();
}
f();

```

## prints {"mode":"minify","compress":{"toplevel":false,"negateIife":true},"mangle":false}: code

```
function f(o){for(h(),function(){a(arguments)}(),k();o.x;)o.y()}f();
```
