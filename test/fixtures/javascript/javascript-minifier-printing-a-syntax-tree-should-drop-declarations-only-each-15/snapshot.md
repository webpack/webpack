## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,17] =[18,19] class[20,25] extends[26,33] name[34,35] {[35,36] }[36,37] ;[37,38] var[39,42] name[43,44] =[45,46] class[47,52] {[53,54] }[54,55] ;[55,56] name[57,58] ([58,59] )[59,60] }[60,61] )[61,62] ([62,63] )[63,64] end=64
```

## parses: tree

```
Program[0,64] sourceType="module"
  body: ExpressionStatement[0,64]
    expression: CallExpression[0,64]
      callee: FunctionExpression[1,61]
        body: BlockStatement[11,61]
          body[0]: VariableDeclaration[12,38] kind="var"
            declarations: VariableDeclarator[16,37]
              id: Identifier[16,17] name="C"
              init: ClassExpression[20,37]
                superClass: Identifier[34,35] name="B"
                body: ClassBody[35,37]
          body[1]: VariableDeclaration[39,56] kind="var"
            declarations: VariableDeclarator[43,55]
              id: Identifier[43,44] name="B"
              init: ClassExpression[47,55]
                body: ClassBody[53,55]
          body[2]: ExpressionStatement[57,60]
            expression: CallExpression[57,60]
              callee: Identifier[57,58] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var C = class extends B {};
    var B = class {};
    g();
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var C=class extends B{};var B=class{};g()})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(){(class extends B{});var B=class{};g()}();
```

## prints {"mode":"copy"}: code

```
(function(){var C = class extends B{}; var B = class {}; g()})()
```
