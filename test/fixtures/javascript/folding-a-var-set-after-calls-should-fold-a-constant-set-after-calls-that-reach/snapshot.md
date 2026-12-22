## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] name[12,16] ([16,17] )[17,18] ;[18,19] var[19,22] name[23,24] =[24,25] num[25,26] ,[26,27] name[27,28] =[28,29] num[29,30] ;[30,31] function[31,39] name[40,41] ([41,42] name[42,43] )[43,44] {[44,45] return[45,51] name[52,53] &[53,54] ([54,55] name[55,56] |[56,57] name[57,58] )[58,59] }[59,60] name[60,66] .[66,67] name[67,68] =[68,69] name[69,70] }[70,71] )[71,72] ([72,73] )[73,74] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body: ExpressionStatement[0,74]
    expression: CallExpression[0,74]
      callee: FunctionExpression[1,71]
        body: BlockStatement[11,71]
          body[0]: ExpressionStatement[12,19]
            expression: CallExpression[12,18]
              callee: Identifier[12,16] name="init"
          body[1]: VariableDeclaration[19,31] kind="var"
            declarations[0]: VariableDeclarator[23,26]
              id: Identifier[23,24] name="A"
              init: Literal[25,26] value=4 raw="4"
            declarations[1]: VariableDeclarator[27,30]
              id: Identifier[27,28] name="B"
              init: Literal[29,30] value=5 raw="5"
          body[2]: FunctionDeclaration[31,60]
            id: Identifier[40,41] name="f"
            params: Identifier[42,43] name="x"
            body: BlockStatement[44,60]
              body: ReturnStatement[45,59]
                argument: BinaryExpression[52,59] operator="&"
                  left: Identifier[52,53] name="x"
                  right: BinaryExpression[55,58] operator="|"
                    left: Identifier[55,56] name="A"
                    right: Identifier[57,58] name="B"
          body[3]: ExpressionStatement[60,70]
            expression: AssignmentExpression[60,70] operator="="
              left: MemberExpression[60,68]
                object: Identifier[60,66] name="window"
                property: Identifier[67,68] name="f"
              right: Identifier[69,70] name="f"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    init();
    var A = 4, B = 5;
    function f(x) {
      return x & (A | B);
    }
    window.f = f;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){init();var A=4,B=5;function f(x){return x&(A|B)}window.f=f})();
```

## prints {"mode":"copy"}: code

```
(function(){init();var A=4,B=5;function f(x){return x&(A|B)}window.f=f})()
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
init(),window.f=function(x){return x&5};
```
