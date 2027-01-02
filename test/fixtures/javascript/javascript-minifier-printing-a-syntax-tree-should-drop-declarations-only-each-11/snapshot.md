## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,17] =[18,19] ([20,21] )[21,22] =>[23,25] {[26,27] }[27,28] ;[28,29] class[30,35] name[36,37] extends[38,45] name[46,47] {[47,48] }[48,49] name[50,51] ([51,52] )[52,53] }[53,54] )[54,55] ([55,56] )[56,57] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body: ExpressionStatement[0,57]
    expression: CallExpression[0,57]
      callee: FunctionExpression[1,54]
        body: BlockStatement[11,54]
          body[0]: VariableDeclaration[12,29] kind="var"
            declarations: VariableDeclarator[16,28]
              id: Identifier[16,17] name="f"
              init: ArrowFunctionExpression[20,28]
                body: BlockStatement[26,28]
          body[1]: ClassDeclaration[30,49]
            id: Identifier[36,37] name="C"
            superClass: Identifier[46,47] name="f"
            body: ClassBody[47,49]
          body[2]: ExpressionStatement[50,53]
            expression: CallExpression[50,53]
              callee: Identifier[50,51] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var f = () => {};
    class C extends f {}
    g();
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var f=()=>{};class C extends f{}g()})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(){var f=()=>{};class C extends f{}g()}();
```

## prints {"mode":"copy"}: code

```
(function(){var f = () => {}; class C extends f{} g()})()
```
