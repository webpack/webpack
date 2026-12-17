## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] class[12,17] name[18,19] {[19,20] name[20,26] name[27,28] ([28,29] )[29,30] {[30,31] return[31,37] name[38,39] }[39,40] }[40,41] name[42,43] ([43,44] )[44,45] }[45,46] )[46,47] ([47,48] )[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: ExpressionStatement[0,49]
    expression: CallExpression[0,49]
      callee: FunctionExpression[1,46]
        body: BlockStatement[11,46]
          body[0]: ClassDeclaration[12,41]
            id: Identifier[18,19] name="A"
            body: ClassBody[19,41]
              body: MethodDefinition[20,40] static kind="method"
                key: Identifier[27,28] name="x"
                value: FunctionExpression[28,40]
                  body: BlockStatement[30,40]
                    body: ReturnStatement[31,39]
                      argument: Identifier[38,39] name="A"
          body[1]: ExpressionStatement[42,45]
            expression: CallExpression[42,45]
              callee: Identifier[42,43] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    class A {
      static x() {
        return A;
      }
    }
    g();
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){class A{static x(){return A}}g()})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
g();
```

## prints {"mode":"copy"}: code

```
(function(){class A{static x(){return A}} g()})()
```
