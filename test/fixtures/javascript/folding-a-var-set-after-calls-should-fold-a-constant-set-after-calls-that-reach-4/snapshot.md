## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,17] =[17,18] name[18,19] ;[19,20] name[20,24] ([24,25] name[25,26] )[26,27] ;[27,28] var[28,31] name[32,33] =[33,34] num[34,35] ;[35,36] function[36,44] name[45,46] ([46,47] )[47,48] {[48,49] return[49,55] name[56,57] }[57,58] name[58,65] .[65,66] name[66,69] ([69,70] name[70,71] ([71,72] )[72,73] )[73,74] }[74,75] )[75,76] ([76,77] )[77,78] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body: ExpressionStatement[0,78]
    expression: CallExpression[0,78]
      callee: FunctionExpression[1,75]
        body: BlockStatement[11,75]
          body[0]: VariableDeclaration[12,20] kind="var"
            declarations: VariableDeclarator[16,19]
              id: Identifier[16,17] name="k"
              init: Identifier[18,19] name="g"
          body[1]: ExpressionStatement[20,28]
            expression: CallExpression[20,27]
              callee: Identifier[20,24] name="init"
              arguments: Identifier[25,26] name="k"
          body[2]: VariableDeclaration[28,36] kind="var"
            declarations: VariableDeclarator[32,35]
              id: Identifier[32,33] name="A"
              init: Literal[34,35] value=4 raw="4"
          body[3]: FunctionDeclaration[36,58]
            id: Identifier[45,46] name="g"
            body: BlockStatement[48,58]
              body: ReturnStatement[49,57]
                argument: Identifier[56,57] name="A"
          body[4]: ExpressionStatement[58,74]
            expression: CallExpression[58,74]
              callee: MemberExpression[58,69]
                object: Identifier[58,65] name="console"
                property: Identifier[66,69] name="log"
              arguments: CallExpression[70,73]
                callee: Identifier[70,71] name="k"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var k = g;
    init(k);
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
(function(){var k=g;init(k);var A=4;function g(){return A}console.log(k())})();
```

## prints {"mode":"copy"}: code

```
(function(){var k=g;init(k);var A=4;function g(){return A}console.log(k())})()
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(){var k=function(){return A};init(k);var A=4;console.log(k())}();
```
