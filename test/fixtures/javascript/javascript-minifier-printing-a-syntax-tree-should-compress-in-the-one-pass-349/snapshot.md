## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] ([13,14] function[14,22] ([22,23] name[23,24] )[24,25] {[25,26] name[26,27] ([27,28] function[28,36] ([36,37] )[37,38] {[38,39] }[39,40] )[40,41] ;[41,42] name[42,43] ([43,44] name[44,45] )[45,46] }[46,47] )[47,48] ([48,49] [[49,50] num[50,51] ][51,52] )[52,53] }[53,54] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body: FunctionDeclaration[0,54]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,54]
      body: ExpressionStatement[13,53]
        expression: CallExpression[13,53]
          callee: FunctionExpression[14,47]
            params: Identifier[23,24] name="o"
            body: BlockStatement[25,47]
              body[0]: ExpressionStatement[26,42]
                expression: CallExpression[26,41]
                  callee: Identifier[26,27] name="h"
                  arguments: FunctionExpression[28,40]
                    body: BlockStatement[38,40]
              body[1]: ExpressionStatement[42,46]
                expression: CallExpression[42,46]
                  callee: Identifier[42,43] name="g"
                  arguments: Identifier[44,45] name="o"
          arguments: ArrayExpression[49,52]
            elements: Literal[50,51] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f() {
  (
    function (o) {
      h(function () {});
      g(o);
    }
  )([1]);
}
```

## prints {"mode":"minify"}: code

```
function f(){(function(o){h(function(){});g(o)})([1])}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){h(function(){}),g([1])}
```

## prints {"mode":"copy"}: code

```
function f(){(function(o){h(function(){});g(o)})([1])}
```
