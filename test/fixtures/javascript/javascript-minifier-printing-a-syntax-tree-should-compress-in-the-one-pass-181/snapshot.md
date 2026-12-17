## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] function[20,28] ([28,29] )[29,30] {[30,31] }[31,32] ;[32,33] return[33,39] name[40,41] .[41,42] name[42,43] }[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: FunctionDeclaration[0,44]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,44]
      body[0]: VariableDeclaration[14,33] kind="var"
        declarations: VariableDeclarator[18,32]
          id: Identifier[18,19] name="b"
          init: FunctionExpression[20,32]
            body: BlockStatement[30,32]
      body[1]: ReturnStatement[33,43]
        argument: MemberExpression[40,43]
          object: Identifier[40,41] name="b"
          property: Identifier[42,43] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var b = function () {};
  return b.x;
}
```

## prints {"mode":"minify"}: code

```
function f(a){var b=function(){};return b.x}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){return function(){}.x}
```

## prints {"mode":"copy"}: code

```
function f(a){var b=function(){};return b.x}
```
