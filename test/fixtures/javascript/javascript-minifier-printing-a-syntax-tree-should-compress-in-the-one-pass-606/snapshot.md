## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,17] =[17,18] function[18,26] ([26,27] )[27,28] {[28,29] name[29,30] ([30,31] )[31,32] }[32,33] ;[33,34] name[34,40] ([40,41] name[41,42] )[42,43] ([43,44] num[44,45] )[45,46] }[46,47] )[47,48] ([48,49] )[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: ExpressionStatement[0,50]
    expression: CallExpression[0,50]
      callee: FunctionExpression[1,47]
        body: BlockStatement[11,47]
          body[0]: VariableDeclaration[12,34] kind="var"
            declarations: VariableDeclarator[16,33]
              id: Identifier[16,17] name="f"
              init: FunctionExpression[18,33]
                body: BlockStatement[28,33]
                  body: ExpressionStatement[29,32]
                    expression: CallExpression[29,32]
                      callee: Identifier[29,30] name="g"
          body[1]: ExpressionStatement[34,46]
            expression: CallExpression[34,46]
              callee: CallExpression[34,43]
                callee: Identifier[34,40] name="Object"
                arguments: Identifier[41,42] name="f"
              arguments: Literal[44,45] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    var f =
      function() {
        g();
      };
    Object(f)(1);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var f=function(){g()};Object(f)(1)})();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
Object(function(){g()})(1);
```

## prints {"mode":"copy"}: code

```
(function(){var f=function(){g()};Object(f)(1)})()
```
