## tokenizes: tokens

```
name[0,2] ([2,3] function[3,11] ([12,13] )[13,14] {[15,16] name[17,18] ([18,19] ([19,20] function[20,28] ([29,30] )[30,31] {[32,33] return[34,40] class[41,46] extends[47,54] ([55,56] new[56,59] .[59,60] name[60,66] ||[67,69] name[70,76] )[76,77] {[78,79] }[79,80] ;[80,81] }[82,83] )[83,84] ([84,85] )[85,86] )[86,87] ;[87,88] }[89,90] )[90,91] ;[91,92] end=92
```

## parses: tree

```
Program[0,92] sourceType="module"
  body: ExpressionStatement[0,92]
    expression: CallExpression[0,91]
      callee: Identifier[0,2] name="it"
      arguments: FunctionExpression[3,90]
        body: BlockStatement[15,90]
          body: ExpressionStatement[17,88]
            expression: CallExpression[17,87]
              callee: Identifier[17,18] name="g"
              arguments: CallExpression[19,86]
                callee: FunctionExpression[20,83]
                  body: BlockStatement[32,83]
                    body: ReturnStatement[34,81]
                      argument: ClassExpression[41,80]
                        superClass: LogicalExpression[56,76] operator="||"
                          left: MetaProperty[56,66]
                            meta: Identifier[56,59] name="new"
                            property: Identifier[60,66] name="target"
                          right: Identifier[70,76] name="Object"
                        body: ClassBody[78,80]
```

## prints {"mode":"beautify"}: code

```
it(
  function() {
    g(
      function() {
        return class extends(new.target || Object){};
      }()
    );
  }
);
```

## prints {"mode":"minify"}: code

```
it(function(){g(function(){return class extends(new.target||Object){}}())});
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
it(function(){g(function(){return class extends(new.target||Object){}}())});
```

## prints {"mode":"copy"}: code

```
it(function () { g((function () { return class extends (new.target || Object) {}; })()); });
```
