## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,17] =[18,19] class[20,25] {[26,27] }[27,28] ;[28,29] name[30,31] =[32,33] name[34,35] ([35,36] )[36,37] ;[37,38] var[39,42] name[43,44] =[45,46] class[47,52] extends[53,60] name[61,62] {[62,63] }[63,64] ;[64,65] name[66,67] ([67,68] )[68,69] }[69,70] )[70,71] ([71,72] )[72,73] end=73
```

## parses: tree

```
Program[0,73] sourceType="module"
  body: ExpressionStatement[0,73]
    expression: CallExpression[0,73]
      callee: FunctionExpression[1,70]
        body: BlockStatement[11,70]
          body[0]: VariableDeclaration[12,29] kind="var"
            declarations: VariableDeclarator[16,28]
              id: Identifier[16,17] name="B"
              init: ClassExpression[20,28]
                body: ClassBody[26,28]
          body[1]: ExpressionStatement[30,38]
            expression: AssignmentExpression[30,37] operator="="
              left: Identifier[30,31] name="B"
              right: CallExpression[34,37]
                callee: Identifier[34,35] name="h"
          body[2]: VariableDeclaration[39,65] kind="var"
            declarations: VariableDeclarator[43,64]
              id: Identifier[43,44] name="C"
              init: ClassExpression[47,64]
                superClass: Identifier[61,62] name="B"
                body: ClassBody[62,64]
          body[3]: ExpressionStatement[66,69]
            expression: CallExpression[66,69]
              callee: Identifier[66,67] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    var B = class {};
    B = h();
    var C = class extends B {};
    g();
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var B=class{};B=h();var C=class extends B{};g()})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(function(){var B=class{};B=h();(class extends B{});g()})();
```

## prints {"mode":"copy"}: code

```
(function(){var B = class {}; B = h(); var C = class extends B{}; g()})()
```
