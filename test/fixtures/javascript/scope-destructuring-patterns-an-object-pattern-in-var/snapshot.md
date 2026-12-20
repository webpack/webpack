## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[15,18] {[19,20] name[21,30] ,[30,31] name[32,35] :[35,36] name[37,42] ,[42,43] name[44,49] :[49,50] {[51,52] name[53,58] }[59,60] }[61,62] =[63,64] name[65,71] ;[71,72] }[73,74] ([74,75] )[75,76] )[76,77] ;[77,78] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body: ExpressionStatement[0,78]
    expression: CallExpression[1,76]
      callee: FunctionExpression[1,74]
        body: BlockStatement[13,74]
          body: VariableDeclaration[15,72] kind="var"
            declarations: VariableDeclarator[19,71]
              id: ObjectPattern[19,62]
                properties[0]: Property[21,30] shorthand kind="init"
                  key: Identifier[21,30] name="shorthand"
                  value: Identifier[21,30] name="shorthand"
                properties[1]: Property[32,42] kind="init"
                  key: Identifier[32,35] name="key"
                  value: Identifier[37,42] name="value"
                properties[2]: Property[44,60] kind="init"
                  key: Identifier[44,49] name="hello"
                  value: ObjectPattern[51,60]
                    properties: Property[53,58] shorthand kind="init"
                      key: Identifier[53,58] name="world"
                      value: Identifier[53,58] name="world"
              init: Identifier[65,71] name="object"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var { shorthand, key: value, hello: { world } } = object;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var{shorthand,key:value,hello:{world}}=object})();
```

## prints {"mode":"copy"}: code

```
(function () { var { shorthand, key: value, hello: { world } } = object; }());
```
