## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] ([13,14] function[14,22] ([22,23] name[23,24] )[24,25] {[25,26] if[26,28] ([28,29] num[29,30] )[30,31] name[31,32] ([32,33] name[33,34] )[34,35] }[35,36] )[36,37] ([37,38] [[38,39] num[39,40] ][40,41] )[41,42] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: FunctionDeclaration[0,43]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,43]
      body: ExpressionStatement[13,42]
        expression: CallExpression[13,42]
          callee: FunctionExpression[14,36]
            params: Identifier[23,24] name="o"
            body: BlockStatement[25,36]
              body: IfStatement[26,35]
                test: Literal[29,30] value=0 raw="0"
                consequent: ExpressionStatement[31,35]
                  expression: CallExpression[31,35]
                    callee: Identifier[31,32] name="g"
                    arguments: Identifier[33,34] name="o"
          arguments: ArrayExpression[38,41]
            elements: Literal[39,40] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f() {
  (
    function (o) {
      if (0) g(o);
    }
  )([1]);
}
```

## prints {"mode":"minify"}: code

```
function f(){(function(o){if(0)g(o)})([1])}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){}
```

## prints {"mode":"copy"}: code

```
function f(){(function(o){if(0)g(o)})([1])}
```
