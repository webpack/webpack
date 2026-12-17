## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] for[12,15] ([15,16] var[16,19] name[20,21] ;[21,22] ;[22,23] )[23,24] name[24,25] ([25,26] name[26,27] )[27,28] }[28,29] )[29,30] ([30,31] )[31,32] ;[32,33] ([33,34] function[34,42] ([42,43] )[43,44] {[44,45] for[45,48] ([48,49] var[49,52] name[53,54] ;[54,55] ;[55,56] )[56,57] name[57,58] ([58,59] name[59,60] )[60,61] }[61,62] )[62,63] ([63,64] )[64,65] ,[65,66] name[66,67] ([67,68] )[68,69] ;[69,70] name[70,71] ([71,72] )[72,73] ,[73,74] ([74,75] function[75,83] ([83,84] )[84,85] {[85,86] for[86,89] ([89,90] var[90,93] name[94,95] ;[95,96] ;[96,97] )[97,98] name[98,99] ([99,100] name[100,101] )[101,102] }[102,103] )[103,104] ([104,105] )[105,106] end=106
```

## parses: tree

```
Program[0,106] sourceType="module"
  body[0]: ExpressionStatement[0,33]
    expression: CallExpression[0,32]
      callee: FunctionExpression[1,29]
        body: BlockStatement[11,29]
          body: ForStatement[12,28]
            init: VariableDeclaration[16,21] kind="var"
              declarations: VariableDeclarator[20,21]
                id: Identifier[20,21] name="i"
            body: ExpressionStatement[24,28]
              expression: CallExpression[24,28]
                callee: Identifier[24,25] name="g"
                arguments: Identifier[26,27] name="i"
  body[1]: ExpressionStatement[33,70]
    expression: SequenceExpression[33,69]
      expressions[0]: CallExpression[33,65]
        callee: FunctionExpression[34,62]
          body: BlockStatement[44,62]
            body: ForStatement[45,61]
              init: VariableDeclaration[49,54] kind="var"
                declarations: VariableDeclarator[53,54]
                  id: Identifier[53,54] name="i"
              body: ExpressionStatement[57,61]
                expression: CallExpression[57,61]
                  callee: Identifier[57,58] name="g"
                  arguments: Identifier[59,60] name="i"
      expressions[1]: CallExpression[66,69]
        callee: Identifier[66,67] name="h"
  body[2]: ExpressionStatement[70,106]
    expression: SequenceExpression[70,106]
      expressions[0]: CallExpression[70,73]
        callee: Identifier[70,71] name="h"
      expressions[1]: CallExpression[74,106]
        callee: FunctionExpression[75,103]
          body: BlockStatement[85,103]
            body: ForStatement[86,102]
              init: VariableDeclaration[90,95] kind="var"
                declarations: VariableDeclarator[94,95]
                  id: Identifier[94,95] name="i"
              body: ExpressionStatement[98,102]
                expression: CallExpression[98,102]
                  callee: Identifier[98,99] name="g"
                  arguments: Identifier[100,101] name="i"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    for (var i; ;) g(i);
  }
)();
(
  function () {
    for (var i; ;) g(i);
  }
)(),
h();
h(),
function () {
  for (var i; ;) g(i);
}();
```

## prints {"mode":"minify"}: code

```
(function(){for(var i;;)g(i)})();(function(){for(var i;;)g(i)})(),h();h(),function(){for(var i;;)g(i)}();
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
for(var i;;)g(i);!function(){for(var i;;)g(i)}(),h(),h(),function(){for(var i;;)g(i)}();
```

## prints {"mode":"copy"}: code

```
(function(){for(var i;;)g(i)})();(function(){for(var i;;)g(i)})(),h();h(),(function(){for(var i;;)g(i)})()
```
