## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] name[10,11] =[11,12] name[12,16] ([16,17] )[17,18] )[18,19] {[19,20] var[20,23] name[24,25] =[25,26] num[26,27] ;[27,28] function[28,36] name[37,38] ([38,39] )[39,40] {[40,41] return[41,47] name[48,49] }[49,50] name[50,57] .[57,58] name[58,61] ([61,62] name[62,63] ([63,64] )[64,65] ,[65,66] name[66,67] ([67,68] )[68,69] )[69,70] }[70,71] )[71,72] ([72,73] )[73,74] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body: ExpressionStatement[0,74]
    expression: CallExpression[0,74]
      callee: FunctionExpression[1,71]
        params: AssignmentPattern[10,18]
          left: Identifier[10,11] name="x"
          right: CallExpression[12,18]
            callee: Identifier[12,16] name="init"
        body: BlockStatement[19,71]
          body[0]: VariableDeclaration[20,28] kind="var"
            declarations: VariableDeclarator[24,27]
              id: Identifier[24,25] name="A"
              init: Literal[26,27] value=4 raw="4"
          body[1]: FunctionDeclaration[28,50]
            id: Identifier[37,38] name="g"
            body: BlockStatement[40,50]
              body: ReturnStatement[41,49]
                argument: Identifier[48,49] name="A"
          body[2]: ExpressionStatement[50,70]
            expression: CallExpression[50,70]
              callee: MemberExpression[50,61]
                object: Identifier[50,57] name="console"
                property: Identifier[58,61] name="log"
              arguments[0]: CallExpression[62,65]
                callee: Identifier[62,63] name="g"
              arguments[1]: CallExpression[66,69]
                callee: Identifier[66,67] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  function (x = init()) {
    var A = 4;
    function g() {
      return A;
    }
    console.log(g(), g());
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(x=init()){var A=4;function g(){return A}console.log(g(),g())})();
```

## prints {"mode":"copy"}: code

```
(function(x=init()){var A=4;function g(){return A}console.log(g(),g())})()
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(x=init()){function g(){return 4}console.log(g(),g())}();
```
