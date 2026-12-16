## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] ([13,14] function[14,22] ([22,23] )[23,24] {[24,25] }[25,26] )[26,27] ([27,28] )[28,29] }[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: FunctionDeclaration[0,30]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,30]
      body: ExpressionStatement[13,29]
        expression: CallExpression[13,29]
          callee: FunctionExpression[14,26]
            body: BlockStatement[24,26]
```

## prints {"mode":"beautify"}: code

```
function f() {
  (function () {})();
}
```

## prints {"mode":"minify"}: code

```
function f(){(function(){})()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){}
```

## prints {"mode":"copy"}: code

```
function f(){(function(){})()}
```
