## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,17] =[17,18] function[18,26] ([26,27] )[27,28] {[28,29] return[29,35] name[36,37] ([37,38] )[38,39] }[39,40] ,[40,41] name[41,42] =[42,43] function[43,51] ([51,52] )[52,53] {[53,54] return[54,60] name[61,62] ([62,63] )[63,64] }[64,65] ;[65,66] name[67,68] ([68,69] )[69,70] }[70,71] )[71,72] ([72,73] )[73,74] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body: ExpressionStatement[0,74]
    expression: CallExpression[0,74]
      callee: FunctionExpression[1,71]
        body: BlockStatement[11,71]
          body[0]: VariableDeclaration[12,66] kind="var"
            declarations[0]: VariableDeclarator[16,40]
              id: Identifier[16,17] name="a"
              init: FunctionExpression[18,40]
                body: BlockStatement[28,40]
                  body: ReturnStatement[29,39]
                    argument: CallExpression[36,39]
                      callee: Identifier[36,37] name="b"
            declarations[1]: VariableDeclarator[41,65]
              id: Identifier[41,42] name="b"
              init: FunctionExpression[43,65]
                body: BlockStatement[53,65]
                  body: ReturnStatement[54,64]
                    argument: CallExpression[61,64]
                      callee: Identifier[61,62] name="a"
          body[1]: ExpressionStatement[67,70]
            expression: CallExpression[67,70]
              callee: Identifier[67,68] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    var a =
      function() {
        return b();
      },
    b =
      function() {
        return a();
      };
    g();
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var a=function(){return b()},b=function(){return a()};g()})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
g();
```

## prints {"mode":"copy"}: code

```
(function(){var a=function(){return b()},b=function(){return a()}; g()})()
```
