## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] ([13,14] function[14,22] ([22,23] name[23,24] )[24,25] {[25,26] name[26,27] ([27,28] name[28,37] )[37,38] }[38,39] )[39,40] ([40,41] [[41,42] num[42,43] ][43,44] )[44,45] }[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: FunctionDeclaration[0,46]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,46]
      body: ExpressionStatement[13,45]
        expression: CallExpression[13,45]
          callee: FunctionExpression[14,39]
            params: Identifier[23,24] name="o"
            body: BlockStatement[25,39]
              body: ExpressionStatement[26,38]
                expression: CallExpression[26,38]
                  callee: Identifier[26,27] name="g"
                  arguments: Identifier[28,37] name="arguments"
          arguments: ArrayExpression[41,44]
            elements: Literal[42,43] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f() {
  (
    function(o) {
      g(arguments);
    }
  )([1]);
}
```

## prints {"mode":"minify"}: code

```
function f(){(function(o){g(arguments)})([1])}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){(function(n){g(arguments)})([1])}
```

## prints {"mode":"copy"}: code

```
function f(){(function(o){g(arguments)})([1])}
```
