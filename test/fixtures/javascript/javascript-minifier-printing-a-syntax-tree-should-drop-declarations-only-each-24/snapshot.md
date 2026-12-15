## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,17] =[17,18] {[18,19] name[19,20] ([20,21] )[21,22] {[22,23] return[23,29] name[30,31] }[31,32] }[32,33] ,[33,34] name[35,36] =[36,37] {[37,38] name[38,39] ([39,40] )[40,41] {[41,42] return[42,48] name[49,50] }[50,51] }[51,52] ;[52,53] name[54,55] ([55,56] name[56,57] )[57,58] }[58,59] )[59,60] ([60,61] )[61,62] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body: ExpressionStatement[0,62]
    expression: CallExpression[0,62]
      callee: FunctionExpression[1,59]
        body: BlockStatement[11,59]
          body[0]: VariableDeclaration[12,53] kind="var"
            declarations[0]: VariableDeclarator[16,33]
              id: Identifier[16,17] name="o"
              init: ObjectExpression[18,33]
                properties: Property[19,32] method kind="init"
                  key: Identifier[19,20] name="m"
                  value: FunctionExpression[20,32]
                    body: BlockStatement[22,32]
                      body: ReturnStatement[23,31]
                        argument: Identifier[30,31] name="p"
            declarations[1]: VariableDeclarator[35,52]
              id: Identifier[35,36] name="p"
              init: ObjectExpression[37,52]
                properties: Property[38,51] method kind="init"
                  key: Identifier[38,39] name="m"
                  value: FunctionExpression[39,51]
                    body: BlockStatement[41,51]
                      body: ReturnStatement[42,50]
                        argument: Identifier[49,50] name="o"
          body[1]: ExpressionStatement[54,58]
            expression: CallExpression[54,58]
              callee: Identifier[54,55] name="g"
              arguments: Identifier[56,57] name="p"
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    var o =
      {
        m() {
          return p;
        }
      },
    p =
      {
        m() {
          return o;
        }
      };
    g(p);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var o={m(){return p}},p={m(){return o}};g(p)})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(function(){var o={m:()=>p},p={m:()=>o};g(p)})();
```

## prints {"mode":"copy"}: code

```
(function(){var o={m(){return p}}, p={m(){return o}}; g(p)})()
```
