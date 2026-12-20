## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] if[12,14] ([14,15] name[15,16] )[16,17] return[17,23] ;[23,24] name[24,25] ([25,26] )[26,27] ;[27,28] return[28,34] num[35,36] }[36,37] )[37,38] ([38,39] )[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: ExpressionStatement[0,40]
    expression: CallExpression[0,40]
      callee: FunctionExpression[1,37]
        body: BlockStatement[11,37]
          body[0]: IfStatement[12,24]
            test: Identifier[15,16] name="c"
            consequent: ReturnStatement[17,24]
          body[1]: ExpressionStatement[24,28]
            expression: CallExpression[24,27]
              callee: Identifier[24,25] name="a"
          body[2]: ReturnStatement[28,36]
            argument: Literal[35,36] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    if (c) return;
    a();
    return 1;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){if(c)return;a();return 1})();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
c||a();
```

## prints {"mode":"copy"}: code

```
(function(){if(c)return;a();return 1})()
```
