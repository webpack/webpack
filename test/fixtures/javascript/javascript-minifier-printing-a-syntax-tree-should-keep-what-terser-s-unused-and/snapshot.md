## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,17] =[17,18] num[18,19] ;[19,20] function[20,28] name[29,30] ([30,31] )[31,32] {[32,33] }[33,34] name[34,35] ([35,36] name[36,37] )[37,38] }[38,39] )[39,40] ([40,41] )[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ExpressionStatement[0,42]
    expression: CallExpression[0,42]
      callee: FunctionExpression[1,39]
        body: BlockStatement[11,39]
          body[0]: VariableDeclaration[12,20] kind="var"
            declarations: VariableDeclarator[16,19]
              id: Identifier[16,17] name="a"
              init: Literal[18,19] value=1 raw="1"
          body[1]: FunctionDeclaration[20,34]
            id: Identifier[29,30] name="u"
            body: BlockStatement[32,34]
          body[2]: ExpressionStatement[34,38]
            expression: CallExpression[34,38]
              callee: Identifier[34,35] name="g"
              arguments: Identifier[36,37] name="a"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var a = 1;
    function u() {}
    g(a);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var a=1;function u(){}g(a)})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
g(1);
```

## prints {"mode":"minify","compress":{"unused":false},"mangle":false}: code

```
!function(){var a=1;function u(){}g(1)}();
```

## prints {"mode":"copy"}: code

```
(function(){var a=1;function u(){}g(a)})()
```
