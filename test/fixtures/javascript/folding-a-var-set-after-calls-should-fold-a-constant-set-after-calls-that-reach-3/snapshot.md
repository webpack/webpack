## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,17] =[17,18] name[18,19] ;[19,20] name[20,24] ([24,25] )[25,26] ;[26,27] var[27,30] name[31,32] =[32,33] num[33,34] ;[34,35] function[35,43] name[44,45] ([45,46] )[46,47] {[47,48] return[48,54] name[55,56] }[56,57] name[57,64] .[64,65] name[65,68] ([68,69] name[69,70] ([70,71] )[71,72] )[72,73] }[73,74] )[74,75] ([75,76] )[76,77] end=77
```

## parses: tree

```
Program[0,77] sourceType="module"
  body: ExpressionStatement[0,77]
    expression: CallExpression[0,77]
      callee: FunctionExpression[1,74]
        body: BlockStatement[11,74]
          body[0]: VariableDeclaration[12,20] kind="var"
            declarations: VariableDeclarator[16,19]
              id: Identifier[16,17] name="k"
              init: Identifier[18,19] name="g"
          body[1]: ExpressionStatement[20,27]
            expression: CallExpression[20,26]
              callee: Identifier[20,24] name="init"
          body[2]: VariableDeclaration[27,35] kind="var"
            declarations: VariableDeclarator[31,34]
              id: Identifier[31,32] name="A"
              init: Literal[33,34] value=4 raw="4"
          body[3]: FunctionDeclaration[35,57]
            id: Identifier[44,45] name="g"
            body: BlockStatement[47,57]
              body: ReturnStatement[48,56]
                argument: Identifier[55,56] name="A"
          body[4]: ExpressionStatement[57,73]
            expression: CallExpression[57,73]
              callee: MemberExpression[57,68]
                object: Identifier[57,64] name="console"
                property: Identifier[65,68] name="log"
              arguments: CallExpression[69,72]
                callee: Identifier[69,70] name="k"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var k = g;
    init();
    var A = 4;
    function g() {
      return A;
    }
    console.log(k());
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var k=g;init();var A=4;function g(){return A}console.log(k())})();
```

## prints {"mode":"copy"}: code

```
(function(){var k=g;init();var A=4;function g(){return A}console.log(k())})()
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(){init();var A=4;console.log(function(){return A}())}();
```
