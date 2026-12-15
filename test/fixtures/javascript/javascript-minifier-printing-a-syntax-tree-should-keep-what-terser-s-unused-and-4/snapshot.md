## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] function[12,20] name[21,22] ([22,23] )[23,24] {[24,25] return[25,31] name[32,33] ([33,34] )[34,35] }[35,36] name[36,37] ([37,38] name[38,39] ([39,40] )[40,41] )[41,42] }[42,43] )[43,44] ([44,45] )[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: ExpressionStatement[0,46]
    expression: CallExpression[0,46]
      callee: FunctionExpression[1,43]
        body: BlockStatement[11,43]
          body[0]: FunctionDeclaration[12,36]
            id: Identifier[21,22] name="f"
            body: BlockStatement[24,36]
              body: ReturnStatement[25,35]
                argument: CallExpression[32,35]
                  callee: Identifier[32,33] name="g"
          body[1]: ExpressionStatement[36,42]
            expression: CallExpression[36,42]
              callee: Identifier[36,37] name="h"
              arguments: CallExpression[38,41]
                callee: Identifier[38,39] name="f"
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    function f() {
      return g();
    }
    h(f());
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function f(){return g()}h(f())})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
h(g());
```

## prints {"mode":"minify","compress":{"inline":false},"mangle":false}: code

```
(function(){function f(){return g()}h(f())})();
```

## prints {"mode":"copy"}: code

```
(function(){function f(){return g()}h(f())})()
```
