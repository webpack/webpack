## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[15,18] name[19,20] ;[20,21] function[22,30] name[31,33] ([33,34] )[34,35] {[36,37] }[37,38] return[39,45] name[46,48] ;[48,49] }[50,51] )[51,52] ([52,53] )[53,54] ;[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body: ExpressionStatement[0,55]
    expression: CallExpression[0,54]
      callee: FunctionExpression[1,51]
        body: BlockStatement[13,51]
          body[0]: VariableDeclaration[15,21] kind="var"
            declarations: VariableDeclarator[19,20]
              id: Identifier[19,20] name="a"
          body[1]: FunctionDeclaration[22,38]
            id: Identifier[31,33] name="a2"
            body: BlockStatement[36,38]
          body[2]: ReturnStatement[39,49]
            argument: Identifier[46,48] name="a2"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var a;
    function a2() {}
    return a2;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var a;function a2(){}return a2})();
```

## prints {"mode":"copy"}: code

```
(function () { var a; function a2() {} return a2; })();
```
