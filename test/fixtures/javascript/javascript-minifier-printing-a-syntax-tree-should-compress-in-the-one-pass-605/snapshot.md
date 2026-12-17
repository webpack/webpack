## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] if[12,14] ([14,15] name[15,16] )[16,17] return[17,23] ;[23,24] ([24,25] name[25,26] ([26,27] )[27,28] ,[28,29] name[29,30] )[30,31] +/-[31,32] name[32,33] }[33,34] )[34,35] ([35,36] )[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: ExpressionStatement[0,37]
    expression: CallExpression[0,37]
      callee: FunctionExpression[1,34]
        body: BlockStatement[11,34]
          body[0]: IfStatement[12,24]
            test: Identifier[15,16] name="x"
            consequent: ReturnStatement[17,24]
          body[1]: ExpressionStatement[24,33]
            expression: BinaryExpression[24,33] operator="+"
              left: SequenceExpression[25,30]
                expressions[0]: CallExpression[25,28]
                  callee: Identifier[25,26] name="a"
                expressions[1]: Identifier[29,30] name="b"
              right: Identifier[32,33] name="c"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    if (x) return;
    (a(), b) + c;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){if(x)return;(a(),b)+c})();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x||(a(),b)+c;
```

## prints {"mode":"copy"}: code

```
(function(){if(x)return;(a(),b)+c})()
```
