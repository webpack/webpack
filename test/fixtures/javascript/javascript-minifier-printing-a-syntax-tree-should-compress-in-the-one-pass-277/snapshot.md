## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] ([14,15] function[15,23] ([23,24] name[24,25] )[25,26] {[26,27] if[27,29] ([29,30] name[30,31] )[31,32] return[32,38] ;[38,39] if[39,41] ([41,42] name[42,43] ([43,44] name[44,45] )[45,46] )[46,47] return[47,53] num[54,55] }[55,56] )[56,57] ([57,58] name[58,59] )[59,60] }[60,61] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body: FunctionDeclaration[0,61]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="y"
    body: BlockStatement[13,61]
      body: ExpressionStatement[14,60]
        expression: CallExpression[14,60]
          callee: FunctionExpression[15,56]
            params: Identifier[24,25] name="x"
            body: BlockStatement[26,56]
              body[0]: IfStatement[27,39]
                test: Identifier[30,31] name="x"
                consequent: ReturnStatement[32,39]
              body[1]: IfStatement[39,55]
                test: CallExpression[42,46]
                  callee: Identifier[42,43] name="g"
                  arguments: Identifier[44,45] name="x"
                consequent: ReturnStatement[47,55]
                  argument: Literal[54,55] value=3 raw="3"
          arguments: Identifier[58,59] name="y"
```

## prints {"mode":"beautify"}: code

```
function f(y) {
  (
    function(x) {
      if (x) return;
      if (g(x)) return 3;
    }
  )(y);
}
```

## prints {"mode":"minify"}: code

```
function f(y){(function(x){if(x)return;if(g(x))return 3})(y)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){!function(n){if(!n&&g(n))return}(n)}
```

## prints {"mode":"copy"}: code

```
function f(y){(function(x){if(x)return;if(g(x))return 3})(y)}
```
