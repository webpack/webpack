## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] function[12,20] name[21,22] ([22,23] )[23,24] {[24,25] }[25,26] comment[27,38|29,36|27,29]/* function[39,47] name[48,49] ([49,50] )[50,51] {[51,52] }[52,53] name[54,55] ([55,56] name[56,57] )[57,58] }[58,59] )[59,60] ([60,61] )[61,62] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body: ExpressionStatement[0,62]
    expression: CallExpression[0,62]
      callee: FunctionExpression[1,59]
        body: BlockStatement[11,59]
          body[0]: FunctionDeclaration[12,26]
            id: Identifier[21,22] name="a"
            body: BlockStatement[24,26]
          body[1]: FunctionDeclaration[39,53]
            id: Identifier[48,49] name="b"
            body: BlockStatement[51,53]
          body[2]: ExpressionStatement[54,58]
            expression: CallExpression[54,58]
              callee: Identifier[54,55] name="g"
              arguments: Identifier[56,57] name="b"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    function a() {}
    function b() {}
    g(b);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function a(){}function b(){}g(b)})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(){/*! keep */function b(){}g(b)}();
```

## prints {"mode":"copy"}: code

```
(function(){function a(){} /*! keep */ function b(){} g(b)})()
```
