## tokenizes: tokens

```
name[0,2] ([2,3] function[3,11] ([12,13] )[13,14] {[15,16] name[17,18] ([18,19] ([19,20] function[20,28] ([29,30] )[30,31] {[32,33] return[34,40] class[41,46] {[47,48] name[49,50] ([50,51] )[51,52] {[53,54] return[55,61] this[62,66] .[66,67] name[67,68] }[69,70] }[71,72] ;[72,73] }[74,75] )[75,76] ([76,77] )[77,78] )[78,79] ;[79,80] }[81,82] )[82,83] ;[83,84] end=84
```

## parses: tree

```
Program[0,84] sourceType="module"
  body: ExpressionStatement[0,84]
    expression: CallExpression[0,83]
      callee: Identifier[0,2] name="it"
      arguments: FunctionExpression[3,82]
        body: BlockStatement[15,82]
          body: ExpressionStatement[17,80]
            expression: CallExpression[17,79]
              callee: Identifier[17,18] name="g"
              arguments: CallExpression[19,78]
                callee: FunctionExpression[20,75]
                  body: BlockStatement[32,75]
                    body: ReturnStatement[34,73]
                      argument: ClassExpression[41,72]
                        body: ClassBody[47,72]
                          body: MethodDefinition[49,70] kind="method"
                            key: Identifier[49,50] name="m"
                            value: FunctionExpression[50,70]
                              body: BlockStatement[53,70]
                                body: ReturnStatement[55,68]
                                  argument: MemberExpression[62,68]
                                    object: ThisExpression[62,66]
                                    property: Identifier[67,68] name="x"
```

## prints {"mode":"beautify"}: code

```
it(
  function() {
    g(
      function() {
        return class {
          m() {
            return this.x;
          }
        };
      }()
    );
  }
);
```

## prints {"mode":"minify"}: code

```
it(function(){g(function(){return class{m(){return this.x}}}())});
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
it(function(){g(class{m(){return this.x}})});
```

## prints {"mode":"copy"}: code

```
it(function () { g((function () { return class { m() { return this.x } }; })()); });
```
