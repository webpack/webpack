## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] if[12,14] ([14,15] name[15,19] ([19,20] )[20,21] )[21,22] {[22,23] function[23,31] name[32,33] ([33,34] )[34,35] {[35,36] return[36,42] name[43,44] }[44,45] }[45,46] name[46,50] ([50,51] name[51,52] )[52,53] ;[53,54] var[54,57] name[58,59] =[59,60] num[60,61] ;[61,62] name[62,69] .[69,70] name[70,73] ([73,74] name[74,75] ([75,76] )[76,77] ,[77,78] name[78,79] ([79,80] )[80,81] )[81,82] }[82,83] )[83,84] ([84,85] )[85,86] end=86
```

## parses: tree

```
Program[0,86] sourceType="module"
  body: ExpressionStatement[0,86]
    expression: CallExpression[0,86]
      callee: FunctionExpression[1,83]
        body: BlockStatement[11,83]
          body[0]: IfStatement[12,46]
            test: CallExpression[15,21]
              callee: Identifier[15,19] name="init"
            consequent: BlockStatement[22,46]
              body: FunctionDeclaration[23,45]
                id: Identifier[32,33] name="g"
                body: BlockStatement[35,45]
                  body: ReturnStatement[36,44]
                    argument: Identifier[43,44] name="A"
          body[1]: ExpressionStatement[46,54]
            expression: CallExpression[46,53]
              callee: Identifier[46,50] name="init"
              arguments: Identifier[51,52] name="g"
          body[2]: VariableDeclaration[54,62] kind="var"
            declarations: VariableDeclarator[58,61]
              id: Identifier[58,59] name="A"
              init: Literal[60,61] value=4 raw="4"
          body[3]: ExpressionStatement[62,82]
            expression: CallExpression[62,82]
              callee: MemberExpression[62,73]
                object: Identifier[62,69] name="console"
                property: Identifier[70,73] name="log"
              arguments[0]: CallExpression[74,77]
                callee: Identifier[74,75] name="g"
              arguments[1]: CallExpression[78,81]
                callee: Identifier[78,79] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    if (init()) {
      function g() {
        return A;
      }
    }
    init(g);
    var A = 4;
    console.log(g(), g());
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){if(init()){function g(){return A}}init(g);var A=4;console.log(g(),g())})();
```

## prints {"mode":"copy"}: code

```
(function(){if(init()){function g(){return A}}init(g);var A=4;console.log(g(),g())})()
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(){if(init()){function g(){return A}}init(g);var A=4;console.log(g(),g())}();
```
