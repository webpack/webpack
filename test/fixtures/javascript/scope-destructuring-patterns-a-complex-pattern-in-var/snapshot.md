## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[15,18] {[19,20] name[21,30] ,[30,31] name[32,35] :[35,36] [[37,38] name[38,39] ,[39,40] name[41,42] ,[42,43] name[44,45] ][45,46] ,[46,47] name[48,53] :[53,54] {[55,56] name[57,62] }[63,64] }[65,66] =[67,68] name[69,75] ;[75,76] }[77,78] ([78,79] )[79,80] )[80,81] ;[81,82] end=82
```

## parses: tree

```
Program[0,82] sourceType="module"
  body: ExpressionStatement[0,82]
    expression: CallExpression[1,80]
      callee: FunctionExpression[1,78]
        body: BlockStatement[13,78]
          body: VariableDeclaration[15,76] kind="var"
            declarations: VariableDeclarator[19,75]
              id: ObjectPattern[19,66]
                properties[0]: Property[21,30] shorthand kind="init"
                  key: Identifier[21,30] name="shorthand"
                  value: Identifier[21,30] name="shorthand"
                properties[1]: Property[32,46] kind="init"
                  key: Identifier[32,35] name="key"
                  value: ArrayPattern[37,46]
                    elements[0]: Identifier[38,39] name="a"
                    elements[1]: Identifier[41,42] name="b"
                    elements[2]: Identifier[44,45] name="c"
                properties[2]: Property[48,64] kind="init"
                  key: Identifier[48,53] name="hello"
                  value: ObjectPattern[55,64]
                    properties: Property[57,62] shorthand kind="init"
                      key: Identifier[57,62] name="world"
                      value: Identifier[57,62] name="world"
              init: Identifier[69,75] name="object"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var { shorthand, key: [a, b, c], hello: { world } } = object;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var{shorthand,key:[a,b,c],hello:{world}}=object})();
```

## prints {"mode":"copy"}: code

```
(function () { var { shorthand, key: [a, b, c], hello: { world } } = object; }());
```
