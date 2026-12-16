## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] return[13,19] ([19,20] function[20,28] ([28,29] name[29,30] )[30,31] {[31,32] return[32,38] num[39,40] }[40,41] )[41,42] ([42,43] name[43,44] ([44,45] )[45,46] )[46,47] ?[47,48] name[48,49] :[49,50] name[50,51] }[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: FunctionDeclaration[0,52]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,52]
      body: ReturnStatement[13,51]
        argument: ConditionalExpression[19,51]
          test: CallExpression[19,47]
            callee: FunctionExpression[20,41]
              params: Identifier[29,30] name="x"
              body: BlockStatement[31,41]
                body: ReturnStatement[32,40]
                  argument: Literal[39,40] value=1 raw="1"
            arguments: CallExpression[43,46]
              callee: Identifier[43,44] name="g"
          consequent: Identifier[48,49] name="c"
          alternate: Identifier[50,51] name="d"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return function (x) {
    return 1;
  }(g()) ? c : d;
}
```

## prints {"mode":"minify"}: code

```
function f(){return function(x){return 1}(g())?c:d}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return function(){return 1}(g())?c:d}
```

## prints {"mode":"copy"}: code

```
function f(){return(function(x){return 1})(g())?c:d}
```
