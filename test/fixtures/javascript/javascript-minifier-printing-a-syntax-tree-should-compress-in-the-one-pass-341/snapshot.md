## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] ([13,14] function[14,22] ([22,23] name[23,24] ,[24,25] name[25,26] )[26,27] {[27,28] name[28,29] ([29,30] name[30,31] ,[31,32] name[32,33] )[33,34] }[34,35] )[35,36] ([36,37] [[37,38] num[38,39] ][39,40] ,[40,41] [[41,42] num[42,43] ][43,44] )[44,45] }[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: FunctionDeclaration[0,46]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,46]
      body: ExpressionStatement[13,45]
        expression: CallExpression[13,45]
          callee: FunctionExpression[14,35]
            params[0]: Identifier[23,24] name="o"
            params[1]: Identifier[25,26] name="p"
            body: BlockStatement[27,35]
              body: ExpressionStatement[28,34]
                expression: CallExpression[28,34]
                  callee: Identifier[28,29] name="g"
                  arguments[0]: Identifier[30,31] name="p"
                  arguments[1]: Identifier[32,33] name="o"
          arguments[0]: ArrayExpression[37,40]
            elements: Literal[38,39] value=1 raw="1"
          arguments[1]: ArrayExpression[41,44]
            elements: Literal[42,43] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f() {
  (
    function (o, p) {
      g(p, o);
    }
  )([1], [2]);
}
```

## prints {"mode":"minify"}: code

```
function f(){(function(o,p){g(p,o)})([1],[2])}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){!function(o){g(o,[1])}([2])}
```

## prints {"mode":"copy"}: code

```
function f(){(function(o,p){g(p,o)})([1],[2])}
```
