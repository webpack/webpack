## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,17] =[17,18] {[18,19] }[19,20] ;[20,21] comment[22,33|24,31|22,24]/* function[34,42] name[43,44] ([44,45] )[45,46] {[46,47] return[47,53] name[54,55] }[55,56] function[57,65] name[66,67] ([67,68] )[68,69] {[69,70] return[70,76] name[77,78] ([78,79] )[79,80] }[80,81] name[82,83] ([83,84] )[84,85] }[85,86] )[86,87] ([87,88] )[88,89] end=89
```

## parses: tree

```
Program[0,89] sourceType="module"
  body: ExpressionStatement[0,89]
    expression: CallExpression[0,89]
      callee: FunctionExpression[1,86]
        body: BlockStatement[11,86]
          body[0]: VariableDeclaration[12,21] kind="var"
            declarations: VariableDeclarator[16,20]
              id: Identifier[16,17] name="a"
              init: ObjectExpression[18,20]
          body[1]: FunctionDeclaration[34,56]
            id: Identifier[43,44] name="f"
            body: BlockStatement[46,56]
              body: ReturnStatement[47,55]
                argument: Identifier[54,55] name="a"
          body[2]: FunctionDeclaration[57,81]
            id: Identifier[66,67] name="u"
            body: BlockStatement[69,81]
              body: ReturnStatement[70,80]
                argument: CallExpression[77,80]
                  callee: Identifier[77,78] name="f"
          body[3]: ExpressionStatement[82,85]
            expression: CallExpression[82,85]
              callee: Identifier[82,83] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var a = {};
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
(function(){var a={};function f(){return a}function u(){return f()}g()})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(){var a={};/*! keep */function f(){return a}g()}();
```

## prints {"mode":"copy"}: code

```
(function(){var a={}; /*! keep */ function f(){return a} function u(){return f()} g()})()
```
