## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,17] ;[17,18] function[19,27] name[28,29] ([29,30] )[30,31] {[31,32] return[32,38] name[39,40] }[40,41] function[42,50] name[51,52] ([52,53] )[53,54] {[54,55] return[55,61] name[62,63] ([63,64] )[64,65] }[65,66] name[67,68] ([68,69] )[69,70] }[70,71] )[71,72] ([72,73] )[73,74] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body: ExpressionStatement[0,74]
    expression: CallExpression[0,74]
      callee: FunctionExpression[1,71]
        body: BlockStatement[11,71]
          body[0]: VariableDeclaration[12,18] kind="var"
            declarations: VariableDeclarator[16,17]
              id: Identifier[16,17] name="a"
          body[1]: FunctionDeclaration[19,41]
            id: Identifier[28,29] name="f"
            body: BlockStatement[31,41]
              body: ReturnStatement[32,40]
                argument: Identifier[39,40] name="a"
          body[2]: FunctionDeclaration[42,66]
            id: Identifier[51,52] name="u"
            body: BlockStatement[54,66]
              body: ReturnStatement[55,65]
                argument: CallExpression[62,65]
                  callee: Identifier[62,63] name="f"
          body[3]: ExpressionStatement[67,70]
            expression: CallExpression[67,70]
              callee: Identifier[67,68] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var a;
    function f() {
      return a;
    }
    function u() {
      return f();
    }
    g();
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var a;function f(){return a}function u(){return f()}g()})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
g();
```

## prints {"mode":"copy"}: code

```
(function(){var a; function f(){return a} function u(){return f()} g()})()
```
