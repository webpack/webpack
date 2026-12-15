## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] function[12,20] name[21,22] ([22,23] )[23,24] {[24,25] return[25,31] name[32,33] ([33,34] )[34,35] }[35,36] function[37,45] name[46,47] ([47,48] )[48,49] {[49,50] return[50,56] name[57,58] ([58,59] )[59,60] }[60,61] name[62,63] ([63,64] name[64,65] )[65,66] }[66,67] )[67,68] ([68,69] )[69,70] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body: ExpressionStatement[0,70]
    expression: CallExpression[0,70]
      callee: FunctionExpression[1,67]
        body: BlockStatement[11,67]
          body[0]: FunctionDeclaration[12,36]
            id: Identifier[21,22] name="a"
            body: BlockStatement[24,36]
              body: ReturnStatement[25,35]
                argument: CallExpression[32,35]
                  callee: Identifier[32,33] name="b"
          body[1]: FunctionDeclaration[37,61]
            id: Identifier[46,47] name="b"
            body: BlockStatement[49,61]
              body: ReturnStatement[50,60]
                argument: CallExpression[57,60]
                  callee: Identifier[57,58] name="a"
          body[2]: ExpressionStatement[62,66]
            expression: CallExpression[62,66]
              callee: Identifier[62,63] name="g"
              arguments: Identifier[64,65] name="a"
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    function a() {
      return b();
    }
    function b() {
      return a();
    }
    g(a);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function a(){return b()}function b(){return a()}g(a)})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(function(){function a(){return a()}g(a)})();
```

## prints {"mode":"copy"}: code

```
(function(){function a(){return b()} function b(){return a()} g(a)})()
```
