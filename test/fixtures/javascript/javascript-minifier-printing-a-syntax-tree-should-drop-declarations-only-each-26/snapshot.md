## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] function[12,20] name[21,22] ([22,23] )[23,24] {[24,25] }[25,26] comment[27,38|29,36|27,29]/* name[39,40] ([40,41] )[41,42] }[42,43] )[43,44] ([44,45] )[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: ExpressionStatement[0,46]
    expression: CallExpression[0,46]
      callee: FunctionExpression[1,43]
        body: BlockStatement[11,43]
          body[0]: FunctionDeclaration[12,26]
            id: Identifier[21,22] name="a"
            body: BlockStatement[24,26]
          body[1]: ExpressionStatement[39,42]
            expression: CallExpression[39,42]
              callee: Identifier[39,40] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    function a() {}
    g();
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function a(){}g()})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
/*! keep */g();
```

## prints {"mode":"copy"}: code

```
(function(){function a(){} /*! keep */ g()})()
```
