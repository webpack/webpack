## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] ([13,14] function[14,22] ([22,23] name[23,24] )[24,25] {[25,26] name[26,27] ([27,28] name[28,29] )[29,30] }[30,31] )[31,32] ([32,33] [[33,34] num[34,35] ][35,36] )[36,37] ;[37,38] ([38,39] function[39,47] ([47,48] name[48,49] )[49,50] {[50,51] name[51,52] ([52,53] name[53,54] )[54,55] }[55,56] )[56,57] ([57,58] [[58,59] num[59,60] ][60,61] )[61,62] }[62,63] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body: FunctionDeclaration[0,63]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,63]
      body[0]: ExpressionStatement[13,38]
        expression: CallExpression[13,37]
          callee: FunctionExpression[14,31]
            params: Identifier[23,24] name="o"
            body: BlockStatement[25,31]
              body: ExpressionStatement[26,30]
                expression: CallExpression[26,30]
                  callee: Identifier[26,27] name="g"
                  arguments: Identifier[28,29] name="o"
          arguments: ArrayExpression[33,36]
            elements: Literal[34,35] value=1 raw="1"
      body[1]: ExpressionStatement[38,62]
        expression: CallExpression[38,62]
          callee: FunctionExpression[39,56]
            params: Identifier[48,49] name="p"
            body: BlockStatement[50,56]
              body: ExpressionStatement[51,55]
                expression: CallExpression[51,55]
                  callee: Identifier[51,52] name="g"
                  arguments: Identifier[53,54] name="p"
          arguments: ArrayExpression[58,61]
            elements: Literal[59,60] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f() {
  (
    function (o) {
      g(o);
    }
  )([1]);
  (
    function (p) {
      g(p);
    }
  )([2]);
}
```

## prints {"mode":"minify"}: code

```
function f(){(function(o){g(o)})([1]);(function(p){g(p)})([2])}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){g([1]),g([2])}
```

## prints {"mode":"copy"}: code

```
function f(){(function(o){g(o)})([1]);(function(p){g(p)})([2])}
```
