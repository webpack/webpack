## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[15,18] name[19,20] =[21,22] num[23,25] ;[25,26] ([27,28] class[28,33] {[34,35] [[36,37] name[37,38] ][38,39] ([39,40] )[40,41] {[42,43] }[43,44] [[45,46] name[46,47] +/-[48,49] num[50,52] ][52,53] ([53,54] )[54,55] {[56,57] }[57,58] }[59,60] )[60,61] ;[61,62] }[63,64] ([64,65] )[65,66] )[66,67] ;[67,68] end=68
```

## parses: tree

```
Program[0,68] sourceType="module"
  body: ExpressionStatement[0,68]
    expression: CallExpression[1,66]
      callee: FunctionExpression[1,64]
        body: BlockStatement[13,64]
          body[0]: VariableDeclaration[15,26] kind="var"
            declarations: VariableDeclarator[19,25]
              id: Identifier[19,20] name="k"
              init: Literal[23,25] value=42 raw="42"
          body[1]: ExpressionStatement[27,62]
            expression: ClassExpression[28,60]
              body: ClassBody[34,60]
                body[0]: MethodDefinition[36,44] computed kind="method"
                  key: Identifier[37,38] name="k"
                  value: FunctionExpression[39,44]
                    body: BlockStatement[42,44]
                body[1]: MethodDefinition[45,58] computed kind="method"
                  key: BinaryExpression[46,52] operator="+"
                    left: Identifier[46,47] name="k"
                    right: Literal[50,52] value=40 raw="40"
                  value: FunctionExpression[53,58]
                    body: BlockStatement[56,58]
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var k = 42;
    (
      class {
        [k]() {}
        [k + 40]() {}
      }
    );
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var k=42;(class{[k](){}[k+40](){}})})();
```

## prints {"mode":"copy"}: code

```
(function () { var k = 42; (class { [k]() {} [k + 40]() {} }); }());
```
