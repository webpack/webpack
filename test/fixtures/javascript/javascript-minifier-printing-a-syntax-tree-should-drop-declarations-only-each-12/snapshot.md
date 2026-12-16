## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,17] =[18,19] ([20,21] )[21,22] =>[23,25] {[26,27] }[27,28] ;[28,29] var[30,33] name[34,35] =[36,37] class[38,43] extends[44,51] name[52,53] {[53,54] }[54,55] ;[55,56] name[57,58] ([58,59] )[59,60] }[60,61] )[61,62] ([62,63] )[63,64] end=64
```

## parses: tree

```
Program[0,64] sourceType="module"
  body: ExpressionStatement[0,64]
    expression: CallExpression[0,64]
      callee: FunctionExpression[1,61]
        body: BlockStatement[11,61]
          body[0]: VariableDeclaration[12,29] kind="var"
            declarations: VariableDeclarator[16,28]
              id: Identifier[16,17] name="f"
              init: ArrowFunctionExpression[20,28]
                body: BlockStatement[26,28]
          body[1]: VariableDeclaration[30,56] kind="var"
            declarations: VariableDeclarator[34,55]
              id: Identifier[34,35] name="C"
              init: ClassExpression[38,55]
                superClass: Identifier[52,53] name="f"
                body: ClassBody[53,55]
          body[2]: ExpressionStatement[57,60]
            expression: CallExpression[57,60]
              callee: Identifier[57,58] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var f = () => {};
    var C = class extends f {};
    g();
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var f=()=>{};var C=class extends f{};g()})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(){var f=()=>{};(class extends f{});g()}();
```

## prints {"mode":"copy"}: code

```
(function(){var f = () => {}; var C = class extends f{}; g()})()
```
