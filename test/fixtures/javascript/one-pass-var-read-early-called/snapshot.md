## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] name[12,13] ([13,14] )[14,15] ;[15,16] var[16,19] name[20,21] =[21,22] num[22,23] ;[23,24] function[24,32] name[33,34] ([34,35] )[35,36] {[36,37] name[37,38] ([38,39] )[39,40] }[40,41] function[41,49] name[50,51] ([51,52] )[52,53] {[53,54] name[54,61] .[61,62] name[62,65] ([65,66] name[66,67] )[67,68] }[68,69] name[69,70] ([70,71] )[71,72] }[72,73] )[73,74] ([74,75] )[75,76] ;[76,77] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body: ExpressionStatement[0,77]
    expression: CallExpression[0,76]
      callee: FunctionExpression[1,73]
        body: BlockStatement[11,73]
          body[0]: ExpressionStatement[12,16]
            expression: CallExpression[12,15]
              callee: Identifier[12,13] name="h"
          body[1]: VariableDeclaration[16,24] kind="var"
            declarations: VariableDeclarator[20,23]
              id: Identifier[20,21] name="A"
              init: Literal[22,23] value=4 raw="4"
          body[2]: FunctionDeclaration[24,41]
            id: Identifier[33,34] name="h"
            body: BlockStatement[36,41]
              body: ExpressionStatement[37,40]
                expression: CallExpression[37,40]
                  callee: Identifier[37,38] name="g"
          body[3]: FunctionDeclaration[41,69]
            id: Identifier[50,51] name="g"
            body: BlockStatement[53,69]
              body: ExpressionStatement[54,68]
                expression: CallExpression[54,68]
                  callee: MemberExpression[54,65]
                    object: Identifier[54,61] name="console"
                    property: Identifier[62,65] name="log"
                  arguments: Identifier[66,67] name="A"
          body[4]: ExpressionStatement[69,72]
            expression: CallExpression[69,72]
              callee: Identifier[69,70] name="h"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    h();
    var A = 4;
    function h() {
      g();
    }
    function g() {
      console.log(A);
    }
    h();
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){h();var A=4;function h(){g()}function g(){console.log(A)}h()})();
```

## prints {"mode":"copy"}: code

```
(function(){h();var A=4;function h(){g()}function g(){console.log(A)}h()})();

```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
h();var A=4;function h(){console.log(A)}h();
```
