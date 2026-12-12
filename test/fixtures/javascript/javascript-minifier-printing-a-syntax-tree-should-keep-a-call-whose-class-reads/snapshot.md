## tokenizes: tokens

```
name[0,2] ([2,3] function[3,11] ([12,13] )[13,14] {[15,16] name[17,18] ([18,19] ([19,20] function[20,28] ([29,30] )[30,31] {[32,33] return[34,40] class[41,46] {[47,48] [[49,50] new[50,53] .[53,54] name[54,60] ][60,61] ([61,62] )[62,63] {[64,65] }[65,66] }[67,68] ;[68,69] }[70,71] )[71,72] ([72,73] )[73,74] )[74,75] ;[75,76] }[77,78] )[78,79] ;[79,80] end=80
```

## parses: tree

```
Program[0,80] sourceType="module"
  body: ExpressionStatement[0,80]
    expression: CallExpression[0,79]
      callee: Identifier[0,2] name="it"
      arguments: FunctionExpression[3,78]
        body: BlockStatement[15,78]
          body: ExpressionStatement[17,76]
            expression: CallExpression[17,75]
              callee: Identifier[17,18] name="g"
              arguments: CallExpression[19,74]
                callee: FunctionExpression[20,71]
                  body: BlockStatement[32,71]
                    body: ReturnStatement[34,69]
                      argument: ClassExpression[41,68]
                        body: ClassBody[47,68]
                          body: MethodDefinition[49,66] computed kind="method"
                            key: MetaProperty[50,60]
                              meta: Identifier[50,53] name="new"
                              property: Identifier[54,60] name="target"
                            value: FunctionExpression[61,66]
                              body: BlockStatement[64,66]
```

## prints {"mode":"beautify"}: code

```
it(
  function() {
    g(
      function() {
        return class {
          [new.target]() {}
        };
      }()
    );
  }
);
```

## prints {"mode":"minify"}: code

```
it(function(){g(function(){return class{[new.target](){}}}())});
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
it(function(){g(function(){return class{[new.target](){}}}())});
```

## prints {"mode":"copy"}: code

```
it(function () { g((function () { return class { [new.target]() {} }; })()); });
```
