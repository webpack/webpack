## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] name[12,16] ([16,17] string[17,22|18,21]="g()" )[22,23] ;[23,24] var[24,27] name[28,29] =[29,30] num[30,31] ;[31,32] function[32,40] name[41,42] ([42,43] )[43,44] {[44,45] return[45,51] name[52,53] }[53,54] name[54,61] .[61,62] name[62,65] ([65,66] name[66,67] ([67,68] )[68,69] ,[69,70] name[70,71] ([71,72] )[72,73] )[73,74] }[74,75] )[75,76] ([76,77] )[77,78] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body: ExpressionStatement[0,78]
    expression: CallExpression[0,78]
      callee: FunctionExpression[1,75]
        body: BlockStatement[11,75]
          body[0]: ExpressionStatement[12,24]
            expression: CallExpression[12,23]
              callee: Identifier[12,16] name="eval"
              arguments: Literal[17,22] value="g()" raw="\"g()\""
          body[1]: VariableDeclaration[24,32] kind="var"
            declarations: VariableDeclarator[28,31]
              id: Identifier[28,29] name="A"
              init: Literal[30,31] value=4 raw="4"
          body[2]: FunctionDeclaration[32,54]
            id: Identifier[41,42] name="g"
            body: BlockStatement[44,54]
              body: ReturnStatement[45,53]
                argument: Identifier[52,53] name="A"
          body[3]: ExpressionStatement[54,74]
            expression: CallExpression[54,74]
              callee: MemberExpression[54,65]
                object: Identifier[54,61] name="console"
                property: Identifier[62,65] name="log"
              arguments[0]: CallExpression[66,69]
                callee: Identifier[66,67] name="g"
              arguments[1]: CallExpression[70,73]
                callee: Identifier[70,71] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    eval("g()");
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
(function(){eval("g()");var A=4;function g(){return A}console.log(g(),g())})();
```

## prints {"mode":"copy"}: code

```
(function(){eval("g()");var A=4;function g(){return A}console.log(g(),g())})()
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(){eval("g()");var A=4;function g(){return A}console.log(g(),g())}();
```
