## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] ([13,14] function[14,22] ([22,23] name[23,24] )[24,25] {[25,26] name[26,27] ([27,28] name[28,29] )[29,30] }[30,31] )[31,32] ([32,33] [[33,34] regexp[34,37|35,36]=/a/ ][37,38] )[38,39] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: FunctionDeclaration[0,40]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,40]
      body: ExpressionStatement[13,39]
        expression: CallExpression[13,39]
          callee: FunctionExpression[14,31]
            params: Identifier[23,24] name="o"
            body: BlockStatement[25,31]
              body: ExpressionStatement[26,30]
                expression: CallExpression[26,30]
                  callee: Identifier[26,27] name="g"
                  arguments: Identifier[28,29] name="o"
          arguments: ArrayExpression[33,38]
            elements: Literal[34,37] raw="/a/"
```

## prints {"mode":"beautify"}: code

```
function f() {
  (
    function (o) {
      g(o);
    }
  )([/a/]);
}
```

## prints {"mode":"minify"}: code

```
function f(){(function(o){g(o)})([/a/])}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){g([/a/])}
```

## prints {"mode":"copy"}: code

```
function f(){(function(o){g(o)})([/a/])}
```
