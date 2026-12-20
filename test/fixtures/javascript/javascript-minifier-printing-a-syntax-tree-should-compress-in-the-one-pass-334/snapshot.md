## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] ([13,14] function[14,22] ([22,23] name[23,24] )[24,25] {[25,26] name[26,27] ([27,28] name[28,29] ,[29,30] name[30,31] )[31,32] }[32,33] )[33,34] ([34,35] [[35,36] num[36,37] ][37,38] )[38,39] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: FunctionDeclaration[0,40]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,40]
      body: ExpressionStatement[13,39]
        expression: CallExpression[13,39]
          callee: FunctionExpression[14,33]
            params: Identifier[23,24] name="o"
            body: BlockStatement[25,33]
              body: ExpressionStatement[26,32]
                expression: CallExpression[26,32]
                  callee: Identifier[26,27] name="g"
                  arguments[0]: Identifier[28,29] name="o"
                  arguments[1]: Identifier[30,31] name="o"
          arguments: ArrayExpression[35,38]
            elements: Literal[36,37] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f() {
  (
    function (o) {
      g(o, o);
    }
  )([1]);
}
```

## prints {"mode":"minify"}: code

```
function f(){(function(o){g(o,o)})([1])}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){!function(o){g(o,o)}([1])}
```

## prints {"mode":"copy"}: code

```
function f(){(function(o){g(o,o)})([1])}
```
