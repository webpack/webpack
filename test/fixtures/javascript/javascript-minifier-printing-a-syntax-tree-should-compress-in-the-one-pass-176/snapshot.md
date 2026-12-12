## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] function[20,28] ([28,29] )[29,30] {[30,31] return[31,37] name[38,39] }[39,40] ;[40,41] name[41,42] .[42,43] name[43,47] ([47,48] )[48,49] }[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: FunctionDeclaration[0,50]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,50]
      body[0]: VariableDeclaration[14,41] kind="var"
        declarations: VariableDeclarator[18,40]
          id: Identifier[18,19] name="b"
          init: FunctionExpression[20,40]
            body: BlockStatement[30,40]
              body: ReturnStatement[31,39]
                argument: Identifier[38,39] name="a"
      body[1]: ExpressionStatement[41,49]
        expression: CallExpression[41,49]
          callee: MemberExpression[41,47]
            object: Identifier[41,42] name="b"
            property: Identifier[43,47] name="call"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var b =
    function() {
      return a;
    };
  b.call();
}
```

## prints {"mode":"minify"}: code

```
function f(a){var b=function(){return a};b.call()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){(function(){return n}).call()}
```

## prints {"mode":"copy"}: code

```
function f(a){var b=function(){return a};b.call()}
```
