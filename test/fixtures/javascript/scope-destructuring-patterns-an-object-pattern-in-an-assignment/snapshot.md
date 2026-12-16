## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] ([15,16] {[16,17] name[18,27] ,[27,28] name[29,32] :[32,33] name[34,39] ,[39,40] name[41,46] :[46,47] {[48,49] name[50,55] }[56,57] }[58,59] =[60,61] name[62,68] )[68,69] ;[69,70] }[71,72] ([72,73] )[73,74] )[74,75] ;[75,76] end=76
```

## parses: tree

```
Program[0,76] sourceType="module"
  body: ExpressionStatement[0,76]
    expression: CallExpression[1,74]
      callee: FunctionExpression[1,72]
        body: BlockStatement[13,72]
          body: ExpressionStatement[15,70]
            expression: AssignmentExpression[16,68] operator="="
              left: ObjectPattern[16,59]
                properties[0]: Property[18,27] shorthand kind="init"
                  key: Identifier[18,27] name="shorthand"
                  value: Identifier[18,27] name="shorthand"
                properties[1]: Property[29,39] kind="init"
                  key: Identifier[29,32] name="key"
                  value: Identifier[34,39] name="value"
                properties[2]: Property[41,57] kind="init"
                  key: Identifier[41,46] name="hello"
                  value: ObjectPattern[48,57]
                    properties: Property[50,55] shorthand kind="init"
                      key: Identifier[50,55] name="world"
                      value: Identifier[50,55] name="world"
              right: Identifier[62,68] name="object"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    ({ shorthand, key: value, hello: { world } } = object);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){({shorthand,key:value,hello:{world}}=object)})();
```

## prints {"mode":"copy"}: code

```
(function () { ({ shorthand, key: value, hello: { world } } = object); }());
```
